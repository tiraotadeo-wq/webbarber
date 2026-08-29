import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// Business config endpoint
app.get('/api/config', (req, res) => {
  res.json({
    name: "El o Ella Estetica Unidex",
    phone: "(804) 440-5800",
    email: "contact@eloellaestetica.com",
    address: "4705 Walmsley Blvd, Richmond, VA 23234",
    hours: "Mon-Sat 9:30 AM - 7:30 PM, Sun 10:00 AM - 4:00 PM",
    tax_rate: 0.053,
    currency: "USD",
    booking_deposit_value: 10,
    stripe_configured: Boolean(process.env.STRIPE_SECRET_KEY),
    gemini_configured: Boolean(process.env.GEMINI_API_KEY || process.env.AI_PROVIDER_API_KEY),
    whatsapp_configured: Boolean(process.env.WHATSAPP_PROVIDER_KEY)
  });
});

// Stripe Checkout Session Creation
app.post('/api/payments/create-checkout-session', async (req, res) => {
  const { appointment_id, total_amount, deposit_amount, customer_name, customer_email, type } = req.body;
  const stripeKey = process.env.STRIPE_SECRET_KEY;

  if (!stripeKey) {
    // Return structured response indicating unconfigured Stripe or demo mode
    return res.json({
      configured: false,
      mode: 'simulation_ready',
      message: 'Stripe API key is not configured in .env. Falling back to secure in-salon / simulated authorization flow.',
      session_id: `sim_session_${Date.now()}`,
      deposit_amount: deposit_amount || 10,
      total_amount: total_amount || 35
    });
  }

  // If Stripe is configured in production, initialize Stripe SDK
  try {
    // Dynamic import to prevent startup crashes when key is not provided
    const Stripe = (await import('stripe')).default;
    const stripe = new Stripe(stripeKey);

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [
        {
          price_data: {
            currency: 'usd',
            product_data: {
              name: `El o Ella Appointment Deposit - ${customer_name}`,
              description: `Secures slot for Appointment #${appointment_id}`
            },
            unit_amount: Math.round((deposit_amount || 10) * 100)
          },
          quantity: 1
        }
      ],
      mode: 'payment',
      success_url: `${process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'}/?payment_success=true&appointment_id=${appointment_id}`,
      cancel_url: `${process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'}/?payment_cancelled=true`
    });

    res.json({ configured: true, url: session.url, session_id: session.id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Stripe Webhook Endpoint (Verifies webhook signature)
app.post('/api/payments/webhook', express.raw({ type: 'application/json' }), async (req, res) => {
  const sig = req.headers['stripe-signature'];
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

  if (!webhookSecret || !sig) {
    return res.status(400).send('Webhook secret or signature missing');
  }

  try {
    const Stripe = (await import('stripe')).default;
    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || '');
    const event = stripe.webhooks.constructEvent(req.body, sig, webhookSecret);

    if (event.type === 'checkout.session.completed') {
      const session = event.data.object;
      console.log(`Payment confirmed for session ${session.id}`);
      // Appointment status transition to confirmed occurs server-side
    }

    res.json({ received: true });
  } catch (err) {
    console.error('Webhook error:', err.message);
    res.status(400).send(`Webhook Error: ${err.message}`);
  }
});

// WhatsApp Webhook Provider Endpoint
app.post('/api/webhooks/whatsapp', async (req, res) => {
  const { Body, From } = req.body;
  if (!process.env.WHATSAPP_PROVIDER_KEY) {
    return res.json({
      status: 'unconfigured',
      message: 'WhatsApp provider credentials are not configured in .env. Incoming webhook received in simulation mode.'
    });
  }
  // Process incoming message with AI tools and respond
  res.json({ status: 'received', from: From, text: Body });
});

// SMS Webhook Provider Endpoint
app.post('/api/webhooks/sms', async (req, res) => {
  const { Body, From } = req.body;
  if (!process.env.SMS_PROVIDER_KEY) {
    return res.json({
      status: 'unconfigured',
      message: 'SMS provider credentials are not configured in .env. Incoming SMS received in simulation mode.'
    });
  }
  res.json({ status: 'received', from: From, text: Body });
});

// Production static file serving or Vite integration
const isProduction = process.env.NODE_ENV === 'production' || fs.existsSync(path.join(__dirname, 'dist'));

if (isProduction && fs.existsSync(path.join(__dirname, 'dist'))) {
  app.use(express.static(path.join(__dirname, 'dist')));
  app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'dist', 'index.html'));
  });
} else {
  // Setup Vite dev server middleware
  const { createServer: createViteServer } = await import('vite');
  const vite = await createViteServer({
    server: { middlewareMode: true }
  });
  app.use(vite.middlewares);
}

app.listen(PORT, '0.0.0.0', () => {
  console.log(`✂️ El o Ella Estetica Unidex server is running on http://0.0.0.0:${PORT}`);
});
