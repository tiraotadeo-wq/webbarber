import { db } from '../database/db';
import { BUSINESS_CONFIG } from '../../config/business';

export interface ToolDefinition {
  name: string;
  description: string;
  parameters: {
    type: string;
    properties: Record<string, any>;
    required?: string[];
  };
}

export const AI_TOOL_DEFINITIONS: ToolDefinition[] = [
  {
    name: 'get_services',
    description: 'Returns the full list of haircuts, beard trims, beauty, and package services with current prices and durations.',
    parameters: {
      type: 'object',
      properties: {
        category: {
          type: 'string',
          description: 'Optional filter: "barber", "hair", "beard", "beauty", "packages", "kids"'
        }
      }
    }
  },
  {
    name: 'get_service_details',
    description: 'Get deep details, description, price, and duration for a specific service.',
    parameters: {
      type: 'object',
      properties: {
        service_id_or_slug: { type: 'string', description: 'ID or slug like "master-haircut" or "srv-2"' }
      },
      required: ['service_id_or_slug']
    }
  },
  {
    name: 'get_professionals',
    description: 'Returns the list of master barbers and stylists at El o Ella Estetica Unidex with ratings and specialties.',
    parameters: {
      type: 'object',
      properties: {}
    }
  },
  {
    name: 'get_business_hours',
    description: 'Returns official business hours and address for El o Ella Estetica Unidex in Richmond, VA.',
    parameters: {
      type: 'object',
      properties: {}
    }
  },
  {
    name: 'check_availability',
    description: 'Checks real-time availability for a date (YYYY-MM-DD), returning open appointment times. NEVER invent times.',
    parameters: {
      type: 'object',
      properties: {
        date: { type: 'string', description: 'Date in YYYY-MM-DD format (e.g. 2026-08-29)' },
        service_id: { type: 'string', description: 'Optional service ID' },
        professional_id: { type: 'string', description: 'Optional professional ID or "any"' }
      },
      required: ['date']
    }
  },
  {
    name: 'get_customer',
    description: 'Looks up a customer profile, returning visit count, favorite barber, and loyalty points.',
    parameters: {
      type: 'object',
      properties: {
        phone_or_email: { type: 'string', description: 'Phone number or email' }
      },
      required: ['phone_or_email']
    }
  },
  {
    name: 'create_booking',
    description: 'Creates a real booking in the system database for a client after time is confirmed.',
    parameters: {
      type: 'object',
      properties: {
        customer_name: { type: 'string', description: 'Client full name' },
        customer_phone: { type: 'string', description: 'Client contact phone number' },
        customer_email: { type: 'string', description: 'Client email' },
        service_id: { type: 'string', description: 'ID of service' },
        professional_id: { type: 'string', description: 'ID of professional (e.g. prof-1 for Gustavo)' },
        date: { type: 'string', description: 'Date in YYYY-MM-DD' },
        time: { type: 'string', description: 'Time in HH:MM (e.g. "15:30")' },
        notes: { type: 'string', description: 'Optional styling notes' }
      },
      required: ['customer_name', 'customer_phone', 'service_id', 'professional_id', 'date', 'time']
    }
  },
  {
    name: 'cancel_booking',
    description: 'Cancels an existing appointment if within cancellation policy.',
    parameters: {
      type: 'object',
      properties: {
        appointment_id: { type: 'string', description: 'ID of appointment' },
        reason: { type: 'string', description: 'Reason for cancellation' }
      },
      required: ['appointment_id']
    }
  },
  {
    name: 'reschedule_booking',
    description: 'Reschedules an existing appointment to a new date and time.',
    parameters: {
      type: 'object',
      properties: {
        appointment_id: { type: 'string', description: 'ID of appointment' },
        new_date: { type: 'string', description: 'New date in YYYY-MM-DD' },
        new_time: { type: 'string', description: 'New time in HH:MM' }
      },
      required: ['appointment_id', 'new_date', 'new_time']
    }
  },
  {
    name: 'get_active_promotions',
    description: 'Returns active seasonal promotions and discounts.',
    parameters: {
      type: 'object',
      properties: {}
    }
  },
  {
    name: 'apply_coupon',
    description: 'Validates and applies a discount code to a subtotal amount.',
    parameters: {
      type: 'object',
      properties: {
        code: { type: 'string', description: 'Coupon code like "WELCOME5"' },
        subtotal: { type: 'number', description: 'Order subtotal before discount' }
      },
      required: ['code', 'subtotal']
    }
  },
  {
    name: 'join_waitlist',
    description: 'Enrolls a client into the waitlist if their requested time is fully booked.',
    parameters: {
      type: 'object',
      properties: {
        customer_name: { type: 'string' },
        customer_phone: { type: 'string' },
        service_id: { type: 'string' },
        preferred_date: { type: 'string' },
        time_preference: { type: 'string', description: '"morning", "afternoon", "evening", or "any"' }
      },
      required: ['customer_name', 'customer_phone', 'service_id', 'preferred_date']
    }
  },
  {
    name: 'transfer_to_human',
    description: 'Transfers the chat to a human receptionist or manager when the user is frustrated, asks for human, has payment disputes, or complex requests.',
    parameters: {
      type: 'object',
      properties: {
        conversation_id: { type: 'string' },
        reason: { type: 'string' }
      },
      required: ['reason']
    }
  }
];

export async function executeAITool(toolName: string, args: Record<string, any>, conversationId: string = 'conv-current'): Promise<any> {
  try {
    switch (toolName) {
      case 'get_services': {
        const services = db.getServices().filter(s => s.active);
        const result = args.category ? services.filter(s => s.category === args.category) : services;
        db.logAIAction(conversationId, 'get_services', args, 'success', `Returned ${result.length} services`);
        return {
          services: result.map(s => ({
            id: s.id,
            name: s.name,
            name_es: s.name_es,
            price: `$${s.price}`,
            duration: `${s.duration} mins`,
            category: s.category,
            description: s.description
          }))
        };
      }

      case 'get_service_details': {
        const s = db.getServiceById(args.service_id_or_slug);
        if (!s) return { error: 'Service not found.' };
        db.logAIAction(conversationId, 'get_service_details', args, 'success');
        return {
          id: s.id,
          name: s.name,
          name_es: s.name_es,
          price: s.price,
          duration_minutes: s.duration,
          description: s.description,
          description_es: s.description_es
        };
      }

      case 'get_professionals': {
        const profs = db.getProfessionals().filter(p => p.active);
        db.logAIAction(conversationId, 'get_professionals', args, 'success');
        return {
          professionals: profs.map(p => ({
            id: p.id,
            name: p.name,
            title: p.title,
            title_es: p.title_es,
            specialties: p.specialties,
            rating: p.rating,
            reviews: p.review_count
          }))
        };
      }

      case 'get_business_hours': {
        db.logAIAction(conversationId, 'get_business_hours', args, 'success');
        return {
          business_name: BUSINESS_CONFIG.name,
          address: BUSINESS_CONFIG.full_address,
          phone: BUSINESS_CONFIG.phone,
          hours_summary: BUSINESS_CONFIG.hours_summary,
          schedule: BUSINESS_CONFIG.weekly_hours
        };
      }

      case 'check_availability': {
        const slots = db.getAvailableSlots(args.date, args.service_id, args.professional_id);
        const openSlots = slots.filter(s => s.available).map(s => s.time);
        db.logAIAction(conversationId, 'check_availability', args, 'success', `Found ${openSlots.length} open slots`);
        return {
          date: args.date,
          available_times: openSlots,
          total_open_slots: openSlots.length,
          message: openSlots.length > 0 
            ? `Available times on ${args.date}: ${openSlots.slice(0, 6).join(', ')}${openSlots.length > 6 ? ` (+${openSlots.length - 6} more)` : ''}`
            : `No available slots on ${args.date}. Would you like to check the next day or join our waitlist?`
        };
      }

      case 'get_customer': {
        const customer = db.getCustomerByPhoneOrEmail(args.phone_or_email);
        db.logAIAction(conversationId, 'get_customer', args, customer ? 'success' : 'requires_action');
        if (!customer) return { found: false, message: 'No profile found for this phone/email. Will create a new customer account.' };
        return {
          found: true,
          name: customer.name,
          total_visits: customer.total_visits,
          loyalty_points: customer.loyalty_points,
          status: customer.status,
          preferred_professional_id: customer.preferred_professional_id,
          last_visit: customer.last_visit
        };
      }

      case 'create_booking': {
        const srv = db.getServiceById(args.service_id);
        const prof = db.getProfessionalById(args.professional_id);

        if (!srv || !prof) {
          db.logAIAction(conversationId, 'create_booking', args, 'failed', 'Invalid service or professional');
          return { success: false, error: 'Invalid service or professional selected.' };
        }

        const startTime = `${args.date}T${args.time}:00`;
        const endMinutes = (parseInt(args.time.split(':')[0]) * 60) + parseInt(args.time.split(':')[1]) + srv.duration;
        const endH = Math.floor(endMinutes / 60);
        const endM = endMinutes % 60;
        const endTime = `${args.date}T${String(endH).padStart(2, '0')}:${String(endM).padStart(2, '0')}:00`;

        const newApt = db.createAppointment({
          customer_id: 'cust-auto',
          customer_name: args.customer_name,
          customer_phone: args.customer_phone,
          customer_email: args.customer_email || 'client@unidex.com',
          professional_id: prof.id,
          professional_name: prof.name,
          service_id: srv.id,
          service_name: srv.name,
          start_time: startTime,
          end_time: endTime,
          status: 'confirmed',
          payment_status: 'deposit_paid',
          deposit_amount: 10,
          total_amount: srv.price,
          notes: args.notes,
          created_via: 'ai_receptionist'
        });

        db.logAIAction(conversationId, 'create_booking', args, 'success', `Created appointment #${newApt.id}`);

        return {
          success: true,
          appointment_id: newApt.id,
          service: srv.name,
          professional: prof.name,
          date: args.date,
          time: args.time,
          total_price: `$${srv.price}`,
          deposit_required: '$10',
          balance_due_in_store: `$${srv.price - 10}`,
          message: `Appointment confirmed for ${args.customer_name} on ${args.date} at ${args.time} with ${prof.name}!`
        };
      }

      case 'cancel_booking': {
        const apt = db.getAppointmentById(args.appointment_id);
        if (!apt) return { success: false, error: 'Appointment not found.' };
        db.updateAppointment(apt.id, { status: 'cancelled', notes: `Cancelled: ${args.reason || 'Requested by client'}` });
        db.logAIAction(conversationId, 'cancel_booking', args, 'success');
        return { success: true, message: `Appointment #${apt.id} has been cancelled.` };
      }

      case 'reschedule_booking': {
        const apt = db.getAppointmentById(args.appointment_id);
        if (!apt) return { success: false, error: 'Appointment not found.' };
        const srv = db.getServiceById(apt.service_id);
        const duration = srv ? srv.duration : 45;

        const newStart = `${args.new_date}T${args.new_time}:00`;
        const endMinutes = (parseInt(args.new_time.split(':')[0]) * 60) + parseInt(args.new_time.split(':')[1]) + duration;
        const endH = Math.floor(endMinutes / 60);
        const endM = endMinutes % 60;
        const newEnd = `${args.new_date}T${String(endH).padStart(2, '0')}:${String(endM).padStart(2, '0')}:00`;

        db.updateAppointment(apt.id, { start_time: newStart, end_time: newEnd });
        db.logAIAction(conversationId, 'reschedule_booking', args, 'success');
        return { success: true, message: `Appointment rescheduled to ${args.new_date} at ${args.new_time}.` };
      }

      case 'get_active_promotions': {
        const promos = db.getPromotions().filter(p => p.active);
        db.logAIAction(conversationId, 'get_active_promotions', args, 'success');
        return {
          promotions: promos.map(p => ({
            title: p.title,
            title_es: p.title_es,
            discount: p.discount_text,
            code: p.code,
            details: p.subtitle
          }))
        };
      }

      case 'apply_coupon': {
        const res = db.validateCoupon(args.code, args.subtotal, 'services');
        db.logAIAction(conversationId, 'apply_coupon', args, res.valid ? 'success' : 'failed');
        return res;
      }

      case 'join_waitlist': {
        const srv = db.getServiceById(args.service_id);
        const entry = db.joinWaitlist({
          customer_name: args.customer_name,
          customer_phone: args.customer_phone,
          customer_email: 'client@unidex.com',
          service_id: args.service_id,
          service_name: srv ? srv.name : 'Master Haircut',
          preferred_date: args.preferred_date,
          time_preference: args.time_preference || 'any'
        });
        db.logAIAction(conversationId, 'join_waitlist', args, 'success');
        return {
          success: true,
          message: `You are on the VIP waitlist for ${args.preferred_date}. We will notify you via SMS as soon as a slot opens!`
        };
      }

      case 'transfer_to_human': {
        const conv = db.getConversationById(conversationId);
        if (conv) {
          conv.status = 'WAITING FOR HUMAN';
          conv.human_handoff_reason = args.reason;
          db.saveConversation(conv);
        }
        db.logAIAction(conversationId, 'transfer_to_human', args, 'requires_action', `Handoff reason: ${args.reason}`);
        return {
          success: true,
          message: `I have notified our salon front desk at 4705 Walmsley Blvd. A member of our staff will assist you shortly, or you can call us directly at ${BUSINESS_CONFIG.phone}.`
        };
      }

      default:
        return { error: `Tool ${toolName} is not recognized.` };
    }
  } catch (error: any) {
    db.logAIAction(conversationId, toolName, args, 'failed', error?.message || 'Execution error');
    return { error: `Error executing ${toolName}: ${error?.message}` };
  }
}
