export type Language = 'en' | 'es';

export const TRANSLATIONS = {
  en: {
    nav: {
      services: "Services",
      team: "Professionals",
      gallery: "Gallery",
      walkins: "Walk-in Queue",
      products: "Products",
      loyalty: "Loyalty & VIP",
      reviews: "Reviews",
      contact: "Location & Hours",
      book_now: "Book Appointment",
      my_account: "My Account",
      admin: "Admin",
      ai_assistant: "AI Concierge"
    },
    hero: {
      badge: "Master Grooming & Beauty Salon",
      headline_1: "Precision Cuts,",
      headline_2: "Unmatched Luxury.",
      subhead: "Richmond's premier destination for master barbering, custom fades, beard sculpting, and luxury hair aesthetics at 4705 Walmsley Blvd.",
      cta_book: "Book Appointment",
      cta_services: "Explore Services",
      cta_whatsapp: "WhatsApp Chat",
      cta_call: "Call (804) 440-5800",
      stats_years: "10+ Years Craft",
      stats_clients: "5,000+ Clients",
      stats_rating: "4.9 ★★★★★ Rating"
    },
    services: {
      title: "Signature Services",
      subtitle: "Crafted with surgical precision, premium organic pomades, and bespoke styling.",
      categories: {
        all: "All Services",
        barber: "Barbershop & Fades",
        hair: "Hair Styling & Color",
        beard: "Beard & Hot Towel",
        beauty: "Facials & Waxing",
        packages: "VIP Combos & Packages",
        kids: "Kids & Teens"
      },
      duration: "min",
      book_this: "Book This Service",
      includes: "Includes",
      starting_from: "From"
    },
    booking: {
      title: "Reserve Your Appointment",
      step1: "1. Service",
      step2: "2. Specialist",
      step3: "3. Date & Time",
      step4: "4. Your Details",
      step5: "5. Deposit & Confirm",
      step6: "6. Confirmed",
      select_service: "Choose Service",
      select_professional: "Select Master Barber / Stylist",
      any_professional: "First Available Professional",
      select_date: "Select Date",
      available_slots: "Available Times for",
      no_slots: "No slots available for this day. Please pick another date or join the VIP waitlist.",
      morning: "Morning",
      afternoon: "Afternoon",
      evening: "Evening",
      your_name: "Full Name",
      your_phone: "Phone Number (for SMS confirmation)",
      your_email: "Email Address",
      notes_placeholder: "Notes or special styling requests (optional)",
      deposit_notice: "A refundable $10 deposit is required to secure your exclusive slot.",
      pay_deposit_now: "Pay $10 Deposit via Stripe",
      pay_in_store: "Pay Full Balance in Store",
      coupon_code: "Coupon or Promo Code",
      apply_coupon: "Apply",
      summary: "Appointment Summary",
      deposit_due: "Deposit Due Today",
      balance_due: "Balance Due at Salon",
      total_price: "Total Service Price",
      confirmed_title: "Appointment Successfully Scheduled!",
      confirmed_msg: "We have sent your confirmation details via SMS and Email.",
      add_to_calendar: "Add to Google Calendar",
      whatsapp_reminder: "Send to WhatsApp",
      book_another: "Book Another Visit",
      join_waitlist: "Join Waitlist Instead"
    },
    walkin: {
      title: "Live Walk-in Queue Tracker",
      subtitle: "Need a cut right now without an appointment? Check current chair wait times or check in remotely.",
      estimated_wait: "Estimated Current Wait",
      mins: "mins",
      in_queue: "people in chair / waiting",
      join_queue_cta: "Check In for Walk-in",
      status_waiting: "Waiting",
      status_in_chair: "In Chair Now",
      status_completed: "Completed"
    },
    team: {
      title: "Master Barbers & Stylists",
      subtitle: "Experienced artisans dedicated to tailoring the exact silhouette, taper, and look you desire.",
      book_with: "Book with",
      rating: "Rating",
      specialties: "Specialties"
    },
    gallery: {
      title: "Artistry & Portfolio",
      subtitle: "Real client transformations, razor-sharp tapers, and hair styling created in our shop.",
      categories: {
        all: "All Looks",
        fades: "Skin Fades & Tapers",
        beards: "Beard Sculpting",
        haircuts: "Men & Women Haircuts",
        beauty: "Beauty & Color",
        before_after: "Before & After"
      }
    },
    products: {
      title: "Professional Boutique",
      subtitle: "Barbershop-grade styling pomades, beard oils, and luxury treatments for daily maintenance.",
      add_to_cart: "Add to Bag",
      in_stock: "In Stock",
      low_stock: "Only a few left",
      out_of_stock: "Sold Out",
      cart_title: "Your Shopping Bag",
      cart_empty: "Your bag is empty",
      checkout: "Secure Checkout",
      tax: "Estimated Tax (5.3% VA)",
      total: "Total"
    },
    loyalty: {
      title: "El o Ella VIP Club",
      subtitle: "Earn 1 point for every $1 spent. Unlock complimentary cuts, priority bookings, and birthday rewards.",
      points_balance: "Your Balance",
      points: "Points",
      rewards_title: "Available VIP Rewards",
      redeem: "Redeem Reward",
      referral_title: "Refer a Friend & Earn $5 + 100 Points",
      referral_desc: "Share your personal invite link. When they visit, they get $5 OFF and you receive 100 VIP points.",
      copy_code: "Copy Link",
      code_copied: "Copied to clipboard!"
    },
    promotions: {
      title: "Special Promotions & Offers",
      claim_offer: "Claim Offer"
    },
    reviews: {
      title: "Client Testimonials",
      subtitle: "Genuine feedback from clients in Richmond, Chesterfield, and surrounding areas.",
      leave_review: "Leave a Review",
      google_review: "Review on Google",
      view_google: "View on Google Maps",
      verified: "Verified Client"
    },
    contact: {
      title: "Visit El o Ella Estetica Unidex",
      subtitle: "Centrally located on Walmsley Blvd with ample private parking.",
      address_label: "Address",
      address_title: "Address & Location",
      phone_label: "Direct Phone",
      phone_title: "Phone & Appointments",
      hours_label: "Salon Hours",
      hours_title: "Operating Hours",
      payments_label: "Accepted Payments",
      get_directions: "Get Directions (Google Maps)",
      call_now: "Call Salon Now",
      send_whatsapp: "Chat on WhatsApp"
    },
    faq: {
      title: "Frequently Asked Questions",
      subtitle: "Everything you need to know about bookings, walk-ins, and policies.",
      q1: "Do I need an appointment or do you accept walk-ins?",
      a1: "We welcome both! While appointments guarantee your preferred specialist and exact time, our master chairs accept walk-in clients during all business hours. You can track current queue times live on this website.",
      q2: "What is your appointment deposit policy?",
      a2: "A $10 deposit is held to guarantee your dedicated chair slot. The full deposit is credited toward your service total upon arrival, with the remaining balance due in-store.",
      q3: "How do I cancel or reschedule my appointment?",
      a3: "You can reschedule or cancel up to 2 hours prior to your scheduled time directly through your online client portal or by calling us at (804) 440-5800.",
      q4: "Can I choose my specific barber or stylist?",
      a4: "Yes! You can choose specifically between Gustavo, Yari, Carlos, Elena, or select 'First Available' for the earliest opening."
    },
    footer: {
      quick_links: "Quick Navigation",
      legal_links: "Policies & Legal",
      privacy: "Privacy Policy",
      terms: "Terms of Service",
      cancellation: "Cancellation Policy",
      refund_policy: "Refund Policy",
      rights: "All rights reserved"
    },
    customer_portal: {
      title: "My Client Account",
      my_appointments: "My Appointments",
      loyalty_points: "VIP Points",
      profile: "Profile & Preferences",
      upcoming: "Upcoming Appointments",
      no_upcoming: "No upcoming appointments scheduled.",
      past_history: "Visit History",
      book_again: "Book Again"
    },
    ai: {
      badge: "24/7 AI Concierge",
      title: "El o Ella Smart Concierge",
      thinking: "AI Concierge is consulting real salon schedule...",
      input_placeholder: "Ask anything in English or Spanish (e.g. 'Book fade tomorrow with Gustavo')..."
    },
    admin: {
      tabs: {
        overview: "Overview",
        appointments: "Appointments",
        walkins: "Walk-in Queue",
        customers: "Customer CRM",
        professionals: "Professionals",
        services: "Services",
        products: "Products",
        coupons: "Coupons",
        ai_logs: "AI Logs",
        automations: "Automations",
        settings: "Settings"
      },
      metrics: {
        today_revenue: "Today's Revenue",
        appointments_today: "Appointments Today",
        walkins_active: "Walk-ins in Line",
        ai_booked: "AI Bookings"
      }
    }
  },
  es: {
    nav: {
      services: "Servicios",
      team: "Profesionales",
      gallery: "Galería",
      walkins: "Turnos en Vivo",
      products: "Productos",
      loyalty: "Puntos y VIP",
      reviews: "Reseñas",
      contact: "Ubicación y Horarios",
      book_now: "Reservar Cita",
      my_account: "Mi Cuenta",
      admin: "Admin",
      ai_assistant: "Recepcionista AI"
    },
    hero: {
      badge: "Peluquería, Barbería y Estética de Lujo",
      headline_1: "Cortes de Precisión,",
      headline_2: "Estilo Inigualable.",
      subhead: "El destino principal en Richmond para barbería maestra, fades impecables, diseño de barba y estética capilar en 4705 Walmsley Blvd.",
      cta_book: "Agendar Cita",
      cta_services: "Ver Servicios",
      cta_whatsapp: "Escribir al WhatsApp",
      cta_call: "Llamar (804) 440-5800",
      stats_years: "10+ Años de Maestría",
      stats_clients: "5,000+ Clientes Felices",
      stats_rating: "4.9 ★★★★★ Calificación"
    },
    services: {
      title: "Nuestros Servicios",
      subtitle: "Trabajados con precisión milimétrica, navaja pulida, productos premium y atención personalizada.",
      categories: {
        all: "Todos los Servicios",
        barber: "Barbería y Fades",
        hair: "Estilo y Color",
        beard: "Barba y Toalla Caliente",
        beauty: "Faciales y Cejas",
        packages: "Combos y Paquetes VIP",
        kids: "Niños y Jóvenes"
      },
      duration: "min",
      book_this: "Reservar Este Servicio",
      includes: "Incluye",
      starting_from: "Desde"
    },
    booking: {
      title: "Reserva Tu Turno",
      step1: "1. Servicio",
      step2: "2. Especialista",
      step3: "3. Fecha y Hora",
      step4: "4. Tus Datos",
      step5: "5. Depósito y Confirmación",
      step6: "6. Confirmado",
      select_service: "Elige el Servicio",
      select_professional: "Selecciona tu Barbero / Estilista",
      any_professional: "Primer Maestro Disponible",
      select_date: "Elige la Fecha",
      available_slots: "Horarios Disponibles para",
      no_slots: "No hay turnos disponibles para este día. Por favor elige otra fecha o únete a la lista de espera.",
      morning: "Mañana",
      afternoon: "Tarde",
      evening: "Noche",
      your_name: "Nombre y Apellido",
      your_phone: "Número de Teléfono (para confirmación SMS)",
      your_email: "Correo Electrónico",
      notes_placeholder: "Notas o peticiones especiales de estilo (opcional)",
      deposit_notice: "Se requiere un depósito reembolsable de $10 para garantizar tu silla exclusiva.",
      pay_deposit_now: "Pagar Depósito de $10 vía Stripe",
      pay_in_store: "Pagar Total en el Salón",
      coupon_code: "Cupón o Código Promocional",
      apply_coupon: "Aplicar",
      summary: "Resumen de la Cita",
      deposit_due: "Depósito a Pagar Hoy",
      balance_due: "Saldo a Pagar en el Salón",
      total_price: "Precio Total del Servicio",
      confirmed_title: "¡Cita Confirmada con Éxito!",
      confirmed_msg: "Hemos enviado los detalles y recordatorios a tu teléfono y correo.",
      add_to_calendar: "Agregar a Google Calendar",
      whatsapp_reminder: "Enviar a WhatsApp",
      book_another: "Agendar Otra Cita",
      join_waitlist: "Unirme a Lista de Espera"
    },
    walkin: {
      title: "Fila y Turnos en Vivo",
      subtitle: "¿Necesitas un corte hoy sin cita previa? Consulta los tiempos de espera en silla o regístrate en vivo.",
      estimated_wait: "Espera Estimada",
      mins: "minutos",
      in_queue: "personas en atención / esperando",
      join_queue_cta: "Unirme a la Fila en Vivo",
      status_waiting: "En Espera",
      status_in_chair: "En Silla Ahora",
      status_completed: "Completado"
    },
    team: {
      title: "Artistas y Maestros del Corte",
      subtitle: "Profesionales expertos dedicados a brindarte la silueta, desvanecido y estilo perfecto.",
      book_with: "Agendar con",
      rating: "Puntuación",
      specialties: "Especialidades"
    },
    gallery: {
      title: "Galería y Transformaciones",
      subtitle: "Trabajos reales, perfilados a navaja, coloración y estética realizados en nuestro salón.",
      categories: {
        all: "Todos",
        fades: "Fades y Tapers",
        beards: "Diseño de Barba",
        haircuts: "Cortes Dama y Caballero",
        beauty: "Color y Estética",
        before_after: "Antes y Después"
      }
    },
    products: {
      title: "Boutique de Productos",
      subtitle: "Pomadas profesionales, aceites de barba y tratamientos capilares de uso diario.",
      add_to_cart: "Agregar a la Bolsa",
      in_stock: "En Stock",
      low_stock: "Pocas Unidades",
      out_of_stock: "Agotado",
      cart_title: "Tu Bolsa de Compras",
      cart_empty: "Tu bolsa está vacía",
      checkout: "Pagar Pedido Seguro",
      tax: "Impuesto Estimado (5.3% VA)",
      total: "Total"
    },
    loyalty: {
      title: "Club VIP El o Ella",
      subtitle: "Gana 1 punto por cada $1 en servicios y productos. Desbloquea cortes gratis y beneficios.",
      points_balance: "Tus Puntos",
      points: "Puntos",
      rewards_title: "Recompensas Disponibles",
      redeem: "Canjear Beneficio",
      referral_title: "Invita a un Amigo y Gana $5 + 100 Puntos",
      referral_desc: "Comparte tu enlace de invitación. Tu amigo recibe $5 de descuento y tú 100 puntos VIP.",
      copy_code: "Copiar Enlace",
      code_copied: "¡Copiado al portapapeles!"
    },
    promotions: {
      title: "Promociones y Ofertas Activas",
      claim_offer: "Aprovechar Oferta"
    },
    reviews: {
      title: "Testimonios de Clientes",
      subtitle: "Opiniones auténticas de clientes en Richmond, Chesterfield y zonas aledañas.",
      leave_review: "Escribir una Reseña",
      google_review: "Ver en Google",
      view_google: "Ver en Google Maps",
      verified: "Cliente Verificado"
    },
    contact: {
      title: "Visítanos en Richmond, VA",
      subtitle: "Ubicación céntrica en Walmsley Blvd con amplio estacionamiento privado.",
      address_label: "Dirección",
      address_title: "Dirección y Salón",
      phone_label: "Teléfono Directo",
      phone_title: "Teléfono y Citas",
      hours_label: "Horarios de Atención",
      hours_title: "Horarios de Atención",
      payments_label: "Métodos de Pago",
      get_directions: "Cómo Llegar (Google Maps)",
      call_now: "Llamar al Salón",
      send_whatsapp: "Mensaje por WhatsApp"
    },
    faq: {
      title: "Preguntas Frecuentes",
      subtitle: "Todo lo que necesitas saber sobre citas, cancelaciones y servicios.",
      q1: "¿Aceptan clientes sin cita (Walk-ins)?",
      a1: "¡Sí, aceptamos walk-ins todos los días! Aunque una cita garantiza tu especialista y horario preferido, siempre atendemos clientes por orden de llegada. Puedes consultar la fila en vivo en esta web.",
      q2: "¿Cómo funciona el depósito de $10?",
      a2: "El depósito de $10 asegura tu turno y se descuenta íntegramente del precio total de tu servicio al pagar en el salón.",
      q3: "¿Puedo cancelar o reagendar mi cita?",
      a3: "Sí, puedes cancelar o cambiar la hora con al menos 2 horas de anticipación desde tu cuenta en la web o llamándonos al (804) 440-5800.",
      q4: "¿Puedo elegir a mi barbero o estilista?",
      a4: "¡Por supuesto! Puedes seleccionar específicamente a Gustavo, Yari, Carlos, Elena o elegir 'Primer Disponible'."
    },
    footer: {
      quick_links: "Navegación Rápida",
      legal_links: "Políticas y Legal",
      privacy: "Política de Privacidad",
      terms: "Términos del Servicio",
      cancellation: "Política de Cancelación",
      refund_policy: "Política de Devolución",
      rights: "Todos los derechos reservados"
    },
    customer_portal: {
      title: "Mi Cuenta de Cliente",
      my_appointments: "Mis Citas",
      loyalty_points: "Puntos VIP",
      profile: "Perfil y Preferencias",
      upcoming: "Citas Próximas",
      no_upcoming: "No tienes citas agendadas actualmente.",
      past_history: "Historial de Visitas",
      book_again: "Reagendar Cita"
    },
    ai: {
      badge: "Recepcionista AI 24/7",
      title: "Concierge Digital El o Ella",
      thinking: "El Asistente AI está consultando la agenda del salón...",
      input_placeholder: "Escribe tu consulta en español o inglés (ej: 'Quiero un fade mañana con Gustavo')..."
    },
    admin: {
      tabs: {
        overview: "Resumen",
        appointments: "Citas",
        walkins: "Turnos en Vivo",
        customers: "Clientes CRM",
        professionals: "Profesionales",
        services: "Servicios",
        products: "Productos",
        coupons: "Cupones",
        ai_logs: "Logs de AI",
        automations: "Automatizaciones",
        settings: "Configuración"
      },
      metrics: {
        today_revenue: "Ingresos de Hoy",
        appointments_today: "Citas de Hoy",
        walkins_active: "Walk-ins en Espera",
        ai_booked: "Reservas por AI"
      }
    }
  }
};
