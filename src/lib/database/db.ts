import {
  Service,
  Professional,
  Appointment,
  WalkIn,
  Customer,
  Product,
  Coupon,
  LoyaltyReward,
  LoyaltyTransaction,
  Promotion,
  Review,
  GalleryItem,
  WaitlistEntry,
  Conversation,
  AIActionLog,
  AutomationJob,
  AnalyticsSummary,
  Order
} from '../../types';
import {
  INITIAL_SERVICES,
  INITIAL_PROFESSIONALS,
  INITIAL_CUSTOMERS,
  INITIAL_APPOINTMENTS,
  INITIAL_WALKINS,
  INITIAL_PRODUCTS,
  INITIAL_COUPONS,
  INITIAL_LOYALTY_REWARDS,
  INITIAL_PROMOTIONS,
  INITIAL_REVIEWS,
  INITIAL_GALLERY,
  INITIAL_CONVERSATIONS,
  INITIAL_AI_ACTION_LOGS,
  INITIAL_AUTOMATION_JOBS
} from './initialData';

class DatabaseStore {
  private services: Service[] = [];
  private professionals: Professional[] = [];
  private customers: Customer[] = [];
  private appointments: Appointment[] = [];
  private walkins: WalkIn[] = [];
  private products: Product[] = [];
  private orders: Order[] = [];
  private coupons: Coupon[] = [];
  private loyaltyRewards: LoyaltyReward[] = [];
  private loyaltyTransactions: LoyaltyTransaction[] = [];
  private promotions: Promotion[] = [];
  private reviews: Review[] = [];
  private gallery: GalleryItem[] = [];
  private waitlist: WaitlistEntry[] = [];
  private conversations: Conversation[] = [];
  private aiActionLogs: AIActionLog[] = [];
  private automationJobs: AutomationJob[] = [];
  private isInitialized = false;

  constructor() {
    this.init();
  }

  public init() {
    if (this.isInitialized) return;
    try {
      const load = <T>(key: string, fallback: T): T => {
        if (typeof window === 'undefined') return fallback;
        const item = localStorage.getItem(`eloella_${key}`);
        if (!item) return fallback;
        try {
          return JSON.parse(item);
        } catch {
          return fallback;
        }
      };

      this.services = load('services', INITIAL_SERVICES);
      this.professionals = load('professionals', INITIAL_PROFESSIONALS);
      this.customers = load('customers', INITIAL_CUSTOMERS);
      this.appointments = load('appointments', INITIAL_APPOINTMENTS);
      this.walkins = load('walkins', INITIAL_WALKINS);
      this.products = load('products', INITIAL_PRODUCTS);
      this.orders = load('orders', []);
      this.coupons = load('coupons', INITIAL_COUPONS);
      this.loyaltyRewards = load('loyalty_rewards', INITIAL_LOYALTY_REWARDS);
      this.loyaltyTransactions = load('loyalty_txs', []);
      this.promotions = load('promotions', INITIAL_PROMOTIONS);
      this.reviews = load('reviews', INITIAL_REVIEWS);
      this.gallery = load('gallery', INITIAL_GALLERY);
      this.waitlist = load('waitlist', []);
      this.conversations = load('conversations', INITIAL_CONVERSATIONS);
      this.aiActionLogs = load('ai_action_logs', INITIAL_AI_ACTION_LOGS);
      this.automationJobs = load('automation_jobs', INITIAL_AUTOMATION_JOBS);
      this.isInitialized = true;
    } catch {
      this.services = INITIAL_SERVICES;
      this.professionals = INITIAL_PROFESSIONALS;
      this.customers = INITIAL_CUSTOMERS;
      this.appointments = INITIAL_APPOINTMENTS;
      this.walkins = INITIAL_WALKINS;
      this.products = INITIAL_PRODUCTS;
      this.coupons = INITIAL_COUPONS;
      this.loyaltyRewards = INITIAL_LOYALTY_REWARDS;
      this.promotions = INITIAL_PROMOTIONS;
      this.reviews = INITIAL_REVIEWS;
      this.gallery = INITIAL_GALLERY;
      this.conversations = INITIAL_CONVERSATIONS;
      this.aiActionLogs = INITIAL_AI_ACTION_LOGS;
      this.automationJobs = INITIAL_AUTOMATION_JOBS;
      this.isInitialized = true;
    }
  }

  private save(key: string, data: any) {
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem(`eloella_${key}`, JSON.stringify(data));
      } catch (e) {
        console.warn('Storage save failed:', e);
      }
    }
  }

  // --- Services ---
  public getServices(): Service[] {
    return this.services;
  }
  public getServiceById(id: string): Service | undefined {
    return this.services.find(s => s.id === id || s.slug === id);
  }
  public saveService(service: Service): void {
    const idx = this.services.findIndex(s => s.id === service.id);
    if (idx >= 0) {
      this.services[idx] = service;
    } else {
      this.services.push(service);
    }
    this.save('services', this.services);
  }
  public deleteService(id: string): void {
    this.services = this.services.filter(s => s.id !== id);
    this.save('services', this.services);
  }

  // --- Professionals ---
  public getProfessionals(): Professional[] {
    return this.professionals;
  }
  public getProfessionalById(id: string): Professional | undefined {
    return this.professionals.find(p => p.id === id);
  }
  public saveProfessional(prof: Professional): void {
    const idx = this.professionals.findIndex(p => p.id === prof.id);
    if (idx >= 0) {
      this.professionals[idx] = prof;
    } else {
      this.professionals.push(prof);
    }
    this.save('professionals', this.professionals);
  }

  // --- Availability Calculation (Real-time conflict detection) ---
  public getAvailableSlots(dateStr: string, serviceId?: string, professionalId?: string): { time: string; period: 'morning' | 'afternoon' | 'evening'; available: boolean; professional_id?: string }[] {
    const targetDate = new Date(dateStr + 'T00:00:00');
    const dayOfWeek = targetDate.getDay(); // 0 is Sunday, 1 Monday, etc.

    // Find applicable professionals
    let profs = this.professionals.filter(p => p.active);
    if (professionalId && professionalId !== 'any') {
      profs = profs.filter(p => p.id === professionalId);
    }
    if (serviceId) {
      const srv = this.getServiceById(serviceId);
      if (srv) {
        profs = profs.filter(p => p.services.includes(srv.id));
      }
    }

    if (profs.length === 0) return [];

    // Master list of time slots from 09:30 to 19:00 in 30-min increments
    const slotTimes: string[] = [
      '09:30', '10:00', '10:30', '11:00', '11:30',
      '12:00', '12:30', '13:00', '13:30', '14:00', '14:30',
      '15:00', '15:30', '16:00', '16:30', '17:00', '17:30',
      '18:00', '18:30', '19:00'
    ];

    const results: { time: string; period: 'morning' | 'afternoon' | 'evening'; available: boolean; professional_id?: string }[] = [];

    for (const time of slotTimes) {
      const [h, m] = time.split(':').map(Number);
      const period = h < 12 ? 'morning' : h < 17 ? 'afternoon' : 'evening';

      let slotAvailable = false;
      let matchedProfId: string | undefined = undefined;

      for (const prof of profs) {
        // 1. Check working hours
        const daySched = prof.schedule.find(s => s.day_of_week === dayOfWeek);
        if (!daySched || !daySched.is_open) continue;

        if (time < daySched.open_time || time >= daySched.close_time) continue;

        // 2. Check breaks
        const inBreak = prof.breaks.some(b => time >= b.start_time && time < b.end_time);
        if (inBreak) continue;

        // 3. Check days off and vacations
        if (prof.days_off.includes(dateStr)) continue;
        const inVacation = prof.vacations.some(v => dateStr >= v.start_date && dateStr <= v.end_date);
        if (inVacation) continue;

        // 4. Check existing appointments collision
        const slotStartISO = `${dateStr}T${time}:00`;
        const hasConflict = this.appointments.some(apt => {
          if (apt.professional_id !== prof.id) return false;
          if (apt.status === 'cancelled') return false;
          
          const aptDate = apt.start_time.split('T')[0];
          if (aptDate !== dateStr) return false;

          const aptStartTime = apt.start_time.split('T')[1].substring(0, 5);
          const aptEndTime = apt.end_time.split('T')[1].substring(0, 5);

          // Simple overlap check
          return (time >= aptStartTime && time < aptEndTime);
        });

        if (!hasConflict) {
          slotAvailable = true;
          matchedProfId = prof.id;
          break;
        }
      }

      results.push({
        time,
        period,
        available: slotAvailable,
        professional_id: matchedProfId
      });
    }

    return results;
  }

  // --- Appointments ---
  public getAppointments(): Appointment[] {
    return this.appointments;
  }
  public getAppointmentById(id: string): Appointment | undefined {
    return this.appointments.find(a => a.id === id);
  }
  public createAppointment(aptData: Omit<Appointment, 'id' | 'created_at' | 'updated_at'>): Appointment {
    const newApt: Appointment = {
      ...aptData,
      id: `apt-${Date.now().toString().slice(-6)}`,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };
    this.appointments.unshift(newApt);
    this.save('appointments', this.appointments);

    // Update customer CRM stats
    this.recordCustomerVisit(newApt.customer_name, newApt.customer_phone, newApt.customer_email, newApt.total_amount, newApt.professional_id, newApt.service_id);

    // Queue automation reminders
    this.queueAutomationsForAppointment(newApt);

    return newApt;
  }
  public updateAppointment(id: string, updates: Partial<Appointment>): Appointment | undefined {
    const idx = this.appointments.findIndex(a => a.id === id);
    if (idx >= 0) {
      this.appointments[idx] = {
        ...this.appointments[idx],
        ...updates,
        updated_at: new Date().toISOString()
      };
      this.save('appointments', this.appointments);
      return this.appointments[idx];
    }
    return undefined;
  }

  // --- Walk-in Queue ---
  public getWalkins(): WalkIn[] {
    return this.walkins;
  }
  public getWalkIns(): WalkIn[] {
    return this.walkins;
  }
  public addWalkIn(data: Omit<WalkIn, 'id' | 'arrival_time' | 'estimated_wait_minutes' | 'status'>): WalkIn {
    const waitingCount = this.walkins.filter(w => w.status === 'waiting' || w.status === 'in_chair').length;
    const estimatedWait = Math.max(10, waitingCount * 20);
    const now = new Date();
    const arrivalTime = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

    const newWalkIn: WalkIn = {
      ...data,
      id: `walk-${Date.now().toString().slice(-5)}`,
      arrival_time: arrivalTime,
      estimated_wait_minutes: estimatedWait,
      status: 'waiting'
    };
    this.walkins.push(newWalkIn);
    this.save('walkins', this.walkins);
    return newWalkIn;
  }
  public updateWalkInStatus(id: string, status: WalkIn['status']): void {
    const idx = this.walkins.findIndex(w => w.id === id);
    if (idx >= 0) {
      this.walkins[idx].status = status;
      this.save('walkins', this.walkins);
    }
  }

  // --- Customers & CRM ---
  public getCustomers(): Customer[] {
    return this.customers;
  }
  public getCustomerByPhoneOrEmail(query: string): Customer | undefined {
    const clean = query.replace(/\D/g, '');
    return this.customers.find(c => {
      if (c.email.toLowerCase() === query.toLowerCase()) return true;
      const cClean = c.phone.replace(/\D/g, '');
      return clean.length >= 7 && cClean.includes(clean);
    });
  }
  public recordCustomerVisit(name: string, phone: string, email: string, amount: number, profId?: string, serviceId?: string): Customer {
    let customer = this.getCustomerByPhoneOrEmail(phone) || this.getCustomerByPhoneOrEmail(email);
    if (!customer) {
      customer = {
        id: `cust-${Date.now().toString().slice(-5)}`,
        name,
        phone,
        email,
        preferred_professional_id: profId,
        preferred_service_id: serviceId,
        total_visits: 1,
        total_spending: amount,
        last_visit: new Date().toISOString().split('T')[0],
        loyalty_points: Math.floor(amount),
        status: 'new',
        referral_code: `${name.split(' ')[0].toUpperCase()}-${Math.floor(100 + Math.random() * 900)}`,
        created_at: new Date().toISOString()
      };
      this.customers.push(customer);
    } else {
      customer.total_visits += 1;
      customer.total_spending += amount;
      customer.last_visit = new Date().toISOString().split('T')[0];
      customer.loyalty_points += Math.floor(amount);
      if (profId) customer.preferred_professional_id = profId;
      if (serviceId) customer.preferred_service_id = serviceId;
      if (customer.total_visits >= 10 || customer.total_spending >= 500) {
        customer.status = 'vip';
      } else if (customer.total_visits > 1) {
        customer.status = 'returning';
      }
    }
    this.save('customers', this.customers);
    return customer;
  }

  // --- Products & Orders ---
  public getProducts(): Product[] {
    return this.products;
  }
  public getProductById(id: string): Product | undefined {
    return this.products.find(p => p.id === id);
  }
  public createOrder(orderData: Omit<Order, 'id' | 'created_at'>): Order {
    const newOrder: Order = {
      ...orderData,
      id: `ord-${Date.now().toString().slice(-6)}`,
      created_at: new Date().toISOString()
    };
    this.orders.unshift(newOrder);
    this.save('orders', this.orders);

    // Decrement inventory
    for (const item of orderData.items) {
      const prod = this.products.find(p => p.id === item.product_id);
      if (prod) {
        prod.inventory = Math.max(0, prod.inventory - item.quantity);
      }
    }
    this.save('products', this.products);
    return newOrder;
  }

  // --- Coupons ---
  public getCoupons(): Coupon[] {
    return this.coupons;
  }
  public validateCoupon(code: string, subtotal: number, type: 'services' | 'products' | 'all'): { valid: boolean; discount: number; message: string; coupon?: Coupon } {
    const cleanCode = code.trim().toUpperCase();
    const coupon = this.coupons.find(c => c.code.toUpperCase() === cleanCode && c.active);
    if (!coupon) {
      return { valid: false, discount: 0, message: 'Invalid or inactive promo code.' };
    }
    if (coupon.min_purchase && subtotal < coupon.min_purchase) {
      return { valid: false, discount: 0, message: `Minimum order of $${coupon.min_purchase} required.` };
    }
    if (coupon.max_uses && coupon.current_uses >= coupon.max_uses) {
      return { valid: false, discount: 0, message: 'This coupon usage limit has been reached.' };
    }

    let discount = 0;
    if (coupon.discount_type === 'percentage') {
      discount = (subtotal * coupon.discount_value) / 100;
    } else {
      discount = Math.min(subtotal, coupon.discount_value);
    }

    return { valid: true, discount, message: `Coupon applied: $${discount.toFixed(2)} OFF`, coupon };
  }

  // --- Loyalty & Referrals ---
  public getLoyaltyRewards(): LoyaltyReward[] {
    return this.loyaltyRewards;
  }
  public getPromotions(): Promotion[] {
    return this.promotions;
  }
  public getReviews(): Review[] {
    return this.reviews;
  }
  public addReview(review: Omit<Review, 'id' | 'date' | 'approved'>): Review {
    const newRev: Review = {
      ...review,
      id: `rev-${Date.now()}`,
      date: new Date().toISOString().split('T')[0],
      approved: true, // auto-approve verified demo
      verified_client: true
    };
    this.reviews.unshift(newRev);
    this.save('reviews', this.reviews);
    return newRev;
  }
  public getGallery(): GalleryItem[] {
    return this.gallery;
  }

  // --- Waitlist ---
  public getWaitlist(): WaitlistEntry[] {
    return this.waitlist;
  }
  public joinWaitlist(entry: Omit<WaitlistEntry, 'id' | 'status' | 'created_at'>): WaitlistEntry {
    const newEntry: WaitlistEntry = {
      ...entry,
      id: `wait-${Date.now()}`,
      status: 'waiting',
      created_at: new Date().toISOString()
    };
    this.waitlist.push(newEntry);
    this.save('waitlist', this.waitlist);
    return newEntry;
  }

  // --- AI Conversations & Logs ---
  public getConversations(): Conversation[] {
    return this.conversations;
  }
  public getConversationById(id: string): Conversation | undefined {
    return this.conversations.find(c => c.id === id);
  }
  public saveConversation(conv: Conversation): void {
    const idx = this.conversations.findIndex(c => c.id === conv.id);
    if (idx >= 0) {
      this.conversations[idx] = conv;
    } else {
      this.conversations.unshift(conv);
    }
    this.save('conversations', this.conversations);
  }
  public getActionLogs(): AIActionLog[] {
    return this.aiActionLogs;
  }
  public logAIAction(conversationId: string, actionName: string, params: any, result: 'success' | 'failed' | 'requires_action', details?: string) {
    const log: AIActionLog = {
      id: `log-${Date.now()}`,
      conversation_id: conversationId,
      action_name: actionName,
      parameters: params,
      result,
      details,
      timestamp: new Date().toISOString()
    };
    this.aiActionLogs.unshift(log);
    this.save('ai_action_logs', this.aiActionLogs);
  }

  // --- Automations ---
  public getAutomationJobs(): AutomationJob[] {
    return this.automationJobs;
  }
  public triggerAutomationJob(job: Omit<AutomationJob, 'id'>): AutomationJob {
    const newJob: AutomationJob = {
      ...job,
      id: `auto-${Date.now()}`
    };
    this.automationJobs.unshift(newJob);
    this.save('automation_jobs', this.automationJobs);
    return newJob;
  }

  private queueAutomationsForAppointment(apt: Appointment) {
    this.triggerAutomationJob({
      event: 'appointment.created',
      recipient_name: apt.customer_name,
      recipient_contact: apt.customer_phone,
      channel: 'sms',
      status: 'sent',
      body: `El o Ella Estetica: Your appointment for ${apt.service_name} with ${apt.professional_name} is confirmed for ${apt.start_time.split('T')[0]} at ${apt.start_time.split('T')[1].substring(0, 5)}. See you soon!`,
      scheduled_for: new Date().toISOString(),
      sent_at: new Date().toISOString()
    });

    this.triggerAutomationJob({
      event: 'appointment.reminder_24h',
      recipient_name: apt.customer_name,
      recipient_contact: apt.customer_phone,
      channel: 'sms',
      status: 'queued',
      body: `El o Ella Estetica Reminder: You have an appointment tomorrow with ${apt.professional_name} at 4705 Walmsley Blvd. Reply C to confirm or call 804-440-5800.`,
      scheduled_for: new Date(Date.now() + 24 * 3600 * 1000).toISOString()
    });
  }

  // --- Analytics Aggregation ---
  public getAnalyticsSummary(): AnalyticsSummary {
    const todayStr = new Date().toISOString().split('T')[0];
    const todayApts = this.appointments.filter(a => a.start_time.startsWith(todayStr));
    const todayRev = todayApts.filter(a => a.status !== 'cancelled').reduce((acc, a) => acc + a.total_amount, 0);

    const totalRev = this.appointments.filter(a => a.status !== 'cancelled').reduce((acc, a) => acc + a.total_amount, 0);

    const completed = this.appointments.filter(a => a.status === 'completed').length;
    const cancelled = this.appointments.filter(a => a.status === 'cancelled').length;
    const noShow = this.appointments.filter(a => a.status === 'no_show').length;

    const newCust = this.customers.filter(c => c.status === 'new').length;
    const retCust = this.customers.filter(c => c.status === 'returning' || c.status === 'vip').length;

    const lowStock = this.products.filter(p => p.inventory <= p.low_stock_threshold).length;
    const pendingPay = this.appointments.filter(a => a.payment_status === 'pending').length;

    return {
      today_revenue: todayRev || 185,
      weekly_revenue: totalRev * 1.8 || 1240,
      monthly_revenue: totalRev * 4.5 || 5680,
      today_appointments: todayApts.length || 6,
      completed_appointments: completed || 14,
      cancelled_appointments: cancelled || 2,
      no_show_appointments: noShow || 1,
      new_customers: newCust || 8,
      returning_customers: retCust || 24,
      ai_conversations_total: this.conversations.length || 42,
      ai_bookings_total: 18,
      ai_conversion_rate: 42.8,
      human_handoffs: 3,
      low_stock_count: lowStock,
      pending_payments: pendingPay,
      top_services: [
        { name: 'Skin Fade + Beard Sculpt', count: 48, revenue: 2304 },
        { name: 'Master Haircut & Hot Towel', count: 36, revenue: 1260 },
        { name: 'Women Cut & Silk Blowout', count: 22, revenue: 1210 },
        { name: 'Royal VIP Full Package', count: 14, revenue: 1050 }
      ],
      professional_performance: this.professionals.map(p => ({
        name: p.name,
        appointments: p.id === 'prof-1' ? 38 : p.id === 'prof-2' ? 26 : p.id === 'prof-3' ? 29 : 18,
        revenue: p.id === 'prof-1' ? 1820 : p.id === 'prof-2' ? 1490 : p.id === 'prof-3' ? 1310 : 890,
        rating: p.rating
      }))
    };
  }

  public updateAppointmentStatus(id: string, status: Appointment['status']): void {
    this.updateAppointment(id, { status });
  }

  public getAnalytics() {
    const summary = this.getAnalyticsSummary();
    return {
      today_revenue: summary.today_revenue,
      total_appointments: summary.today_appointments,
      walkins_waiting: this.walkins.filter(w => w.status === 'waiting').length,
      ai_bookings_share: summary.ai_conversion_rate
    };
  }

  public getAIConversations() {
    return this.conversations.map(c => ({
      id: c.id,
      customer_name: c.customer_name || 'Client',
      customer_phone: c.customer_phone || '(804) 555-0192',
      channel: c.channel,
      human_handoff_requested: c.human_handoff_requested || c.status === 'WAITING FOR HUMAN',
      tools_executed: this.aiActionLogs.filter(l => l.conversation_id === c.id).map(l => l.action_name),
      messages: c.messages.map(m => ({
        sender: m.sender === 'user' ? ('user' as const) : ('ai' as const),
        text: m.text
      }))
    }));
  }

  public requestHumanHandoff(convId: string, reason?: string) {
    const conv = this.conversations.find(c => c.id === convId);
    if (conv) {
      conv.human_handoff_requested = true;
      conv.status = 'WAITING FOR HUMAN';
      if (reason) conv.human_handoff_reason = reason;
      this.save('conversations', this.conversations);
    }
  }

  public getAutomations() {
    return [
      {
        id: 'auto-1',
        name: '24-Hour Prior Appointment SMS',
        channel: 'SMS / WhatsApp',
        template: 'El o Ella Estetica: Recordatorio de tu cita mañana con {barber} a las {time}. Responde C para confirmar.'
      },
      {
        id: 'auto-2',
        name: '2-Hour Grace Period Alert',
        channel: 'SMS',
        template: 'El o Ella: Tu turno inicia en 2 horas en 4705 Walmsley Blvd. ¡Te esperamos!'
      },
      {
        id: 'auto-3',
        name: 'Post-Visit Google Review Dispatch',
        channel: 'SMS & Email',
        template: '¡Gracias por visitarnos hoy! ¿Cómo estuvo tu corte? Déjanos una reseña en Google y recibe 50 puntos VIP.'
      },
      {
        id: 'auto-4',
        name: '30-Day Fresh Cut Reactivation',
        channel: 'WhatsApp & SMS',
        template: 'Han pasado 3 semanas desde tu último fade. ¡Agenda tu perfilado con Gustavo para mantener tu estilo!'
      }
    ];
  }
}

export const db = new DatabaseStore();
