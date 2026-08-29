import {
  Service,
  Professional,
  Appointment,
  WalkIn,
  Customer,
  Product,
  Coupon,
  LoyaltyReward,
  Promotion,
  Review,
  GalleryItem,
  Conversation,
  AIActionLog,
  AutomationJob
} from '../../types';

export const INITIAL_SERVICES: Service[] = [
  {
    id: 'srv-1',
    name: 'Master Haircut & Hot Towel',
    name_es: 'Corte Maestro y Toalla Caliente',
    slug: 'master-haircut',
    description: 'Precision haircut with razor neck shave, hot towel treatment, styling with premium pomade, and refreshing aftershave cologne.',
    description_es: 'Corte de precisión con rasurado a navaja en cuello, tratamiento de toalla caliente, peinado con pomada premium y loción refrescante.',
    price: 35,
    duration: 35,
    category: 'barber',
    image: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?q=80&w=800',
    active: true,
    featured: true,
    available_professionals: ['prof-1', 'prof-3']
  },
  {
    id: 'srv-2',
    name: 'Skin Fade + Beard Sculpt & Steam',
    name_es: 'Skin Fade + Diseño de Barba y Vapor',
    slug: 'skin-fade-beard',
    description: 'Flawless low/mid/high bald fade tailored to your head shape, paired with precision beard shaping, hot foam razor line-up, and aromatic steam.',
    description_es: 'Degradado a la piel (bajo, medio o alto) adaptado a tu estilo, con perfilado de barba a navaja, espuma caliente y vapor aromático.',
    price: 48,
    duration: 50,
    category: 'barber',
    image: 'https://images.unsplash.com/photo-1621605815971-fbc98d665033?q=80&w=800',
    active: true,
    featured: true,
    available_professionals: ['prof-1', 'prof-3']
  },
  {
    id: 'srv-3',
    name: 'Signature Beard Sculpting & Razor',
    name_es: 'Perfilado de Barba y Navaja',
    slug: 'beard-sculpt',
    description: 'Complete beard detailing, length trimming, mustache shaping, essential beard oils, and crisp straight-razor contouring.',
    description_es: 'Detallado completo de barba, rebajado de volumen, diseño de bigote, aceites esenciales nutritivos y contorno ultra nítido con navaja.',
    price: 25,
    duration: 25,
    category: 'beard',
    image: 'https://images.unsplash.com/photo-1622286342621-4bd786c2447c?q=80&w=800',
    active: true,
    featured: false,
    available_professionals: ['prof-1', 'prof-3']
  },
  {
    id: 'srv-4',
    name: 'Royal VIP Full Grooming Experience',
    name_es: 'Experiencia Real VIP Todo Incluido',
    slug: 'royal-vip-package',
    description: 'The ultimate gentleman service: Custom haircut, luxury beard sculpting, exfoliating facial steam, black peel-off mask, scalp massage, and ear/nose wax.',
    description_es: 'El servicio de lujo definitivo: Corte personalizado, barba maestra, vapor exfoliante, mascarilla negra purificante, masaje capilar y cera de orejas/nariz.',
    price: 75,
    duration: 65,
    category: 'packages',
    image: 'https://images.unsplash.com/photo-1599351431202-1e0f0137899a?q=80&w=800',
    active: true,
    featured: true,
    available_professionals: ['prof-1', 'prof-3', 'prof-4']
  },
  {
    id: 'srv-5',
    name: 'Youth / Kids Haircut (Under 13)',
    name_es: 'Corte Infantil y Juvenil (<13 años)',
    slug: 'kids-haircut',
    description: 'Patient, gentle, and modern haircuts for boys and young gentlemen with styling and fun razor designs upon request.',
    description_es: 'Cortes modernos y con paciencia para niños y jóvenes, incluyendo peinado y líneas de diseño si se solicita.',
    price: 28,
    duration: 30,
    category: 'kids',
    image: 'https://images.unsplash.com/photo-1517832606589-7629c3395909?q=80&w=800',
    active: true,
    featured: false,
    available_professionals: ['prof-1', 'prof-2', 'prof-3']
  },
  {
    id: 'srv-6',
    name: 'Women Cut, Layering & Silk Blowout',
    name_es: 'Corte Dama, Capas y Secado Seda',
    slug: 'women-cut-blowout',
    description: 'Bespoke women cut, framing layers, deep wash with luxury botanical shampoo, and thermal silk blowout finish.',
    description_es: 'Corte femenino personalizado, capas con movimiento, lavado profundo con champú botánico y secado profesional efecto seda.',
    price: 55,
    duration: 55,
    category: 'hair',
    image: 'https://images.unsplash.com/photo-1560869713-7d0a29430803?q=80&w=800',
    active: true,
    featured: true,
    available_professionals: ['prof-2', 'prof-4']
  },
  {
    id: 'srv-7',
    name: 'Balayage, Highlights & Color Retouch',
    name_es: 'Balayage, Mechas y Retoque de Color',
    slug: 'color-balayage',
    description: 'Expert hair lightening and dimensional tones with Olaplex bond repair therapy and customized toner glossing.',
    description_es: 'Decoloración artística y tonos con dimensión, terapia reconstructora Olaplex y matizado de brillo duradero.',
    price: 110,
    duration: 105,
    category: 'hair',
    image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=800',
    active: true,
    featured: false,
    available_professionals: ['prof-2', 'prof-4']
  },
  {
    id: 'srv-8',
    name: 'Purifying Charcoal Facial & Steam',
    name_es: 'Facial Purificante de Carbón y Vapor',
    slug: 'charcoal-facial',
    description: 'Deep pore unclogging, ultrasonic exfoliation, detoxifying black mask, cold towel tone, and nourishing peptide hydration.',
    description_es: 'Limpieza profunda de poros, exfoliación ultrasónica, mascarilla de carbón activo, toalla fría y suero nutritivo de hidratación.',
    price: 38,
    duration: 35,
    category: 'beauty',
    image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=800',
    active: true,
    featured: false,
    available_professionals: ['prof-2', 'prof-4']
  }
];

export const INITIAL_PROFESSIONALS: Professional[] = [
  {
    id: 'prof-1',
    name: 'Gustavo',
    title: 'Master Barber & Founder',
    title_es: 'Maestro Barbero y Fundador',
    photo: 'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?q=80&w=800',
    bio: '10+ years mastering classic razor arts, zero-gap skin tapers, and precision silhouette fading in Richmond, VA.',
    bio_es: 'Más de 10 años perfeccionando el arte de la navaja, degradados a la piel y diseño de siluetas masculinas en Richmond, VA.',
    specialties: ['Skin Fades', 'Hot Razor Shaves', 'Beard Styling', 'Hair Tattoos'],
    services: ['srv-1', 'srv-2', 'srv-3', 'srv-4', 'srv-5'],
    schedule: [
      { day_of_week: 1, open_time: '09:30', close_time: '19:30', is_open: true },
      { day_of_week: 2, open_time: '09:30', close_time: '19:30', is_open: true },
      { day_of_week: 3, open_time: '09:30', close_time: '19:30', is_open: true },
      { day_of_week: 4, open_time: '09:30', close_time: '19:30', is_open: true },
      { day_of_week: 5, open_time: '09:30', close_time: '19:30', is_open: true },
      { day_of_week: 6, open_time: '09:30', close_time: '19:30', is_open: true },
      { day_of_week: 0, open_time: '10:00', close_time: '16:00', is_open: false },
    ],
    breaks: [{ start_time: '13:30', end_time: '14:15' }],
    days_off: [],
    vacations: [],
    social_links: { instagram: 'gustavo_cuts_rva' },
    rating: 4.98,
    review_count: 342,
    active: true
  },
  {
    id: 'prof-2',
    name: 'Yari',
    title: 'Senior Hair Stylist & Colorist',
    title_es: 'Estilista Senior y Colorista Master',
    photo: 'https://images.unsplash.com/photo-1595152772835-219674b2a8a6?q=80&w=800',
    bio: 'Specialized in women styling, dimensional balayage, keratin smoothing therapies, and bridal hair aesthetics.',
    bio_es: 'Especialista en estilismo femenino, balayage dimensional, keratina alisadora y peinados para eventos de gala.',
    specialties: ['Balayage & Color', 'Silk Blowouts', 'Keratin Therapy', 'Facial Care'],
    services: ['srv-5', 'srv-6', 'srv-7', 'srv-8'],
    schedule: [
      { day_of_week: 1, open_time: '10:00', close_time: '19:00', is_open: true },
      { day_of_week: 2, open_time: '10:00', close_time: '19:00', is_open: true },
      { day_of_week: 3, open_time: '10:00', close_time: '19:00', is_open: true },
      { day_of_week: 4, open_time: '10:00', close_time: '19:00', is_open: true },
      { day_of_week: 5, open_time: '10:00', close_time: '19:00', is_open: true },
      { day_of_week: 6, open_time: '09:30', close_time: '18:00', is_open: true },
      { day_of_week: 0, open_time: '10:00', close_time: '16:00', is_open: true },
    ],
    breaks: [{ start_time: '14:00', end_time: '14:45' }],
    days_off: [],
    vacations: [],
    social_links: { instagram: 'yari_hair_creations' },
    rating: 4.95,
    review_count: 215,
    active: true
  },
  {
    id: 'prof-3',
    name: 'Carlos',
    title: 'Precision Barber & Texture Stylist',
    title_es: 'Barbero de Precisión y Estilo Urbano',
    photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=800',
    bio: 'Creator of modern textured crops, burst fades, freestyle razor parts, and beard symmetry architecture.',
    bio_es: 'Creador de cortes texturizados modernos, burst fades, grecas artísticas y simetría de barba con navaja.',
    specialties: ['Burst Fades', 'Textured Crops', 'Razor Designs', 'Beard Architecture'],
    services: ['srv-1', 'srv-2', 'srv-3', 'srv-4', 'srv-5'],
    schedule: [
      { day_of_week: 1, open_time: '09:30', close_time: '19:30', is_open: true },
      { day_of_week: 2, open_time: '09:30', close_time: '19:30', is_open: true },
      { day_of_week: 3, open_time: '09:30', close_time: '19:30', is_open: true },
      { day_of_week: 4, open_time: '09:30', close_time: '19:30', is_open: true },
      { day_of_week: 5, open_time: '09:30', close_time: '19:30', is_open: true },
      { day_of_week: 6, open_time: '09:30', close_time: '19:30', is_open: true },
      { day_of_week: 0, open_time: '10:00', close_time: '16:00', is_open: true },
    ],
    breaks: [{ start_time: '13:00', end_time: '13:45' }],
    days_off: [],
    vacations: [],
    social_links: { instagram: 'carlos_barber_unidex' },
    rating: 4.92,
    review_count: 189,
    active: true
  },
  {
    id: 'prof-4',
    name: 'Elena',
    title: 'Esthetician & Hair Care Specialist',
    title_es: 'Esteticista y Especialista Capilar',
    photo: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=800',
    bio: 'Dedicated to luxury scalp health, deep conditioning treatments, ultrasonic facials, and women cuts.',
    bio_es: 'Dedicada a la salud del cuero cabelludo, tratamientos nutritivos profundos, faciales ultrasónicos y corte femenino.',
    specialties: ['Deep Conditioning', 'Scalp Detox', 'Facials', 'Women Blowouts'],
    services: ['srv-4', 'srv-6', 'srv-7', 'srv-8'],
    schedule: [
      { day_of_week: 2, open_time: '10:00', close_time: '18:30', is_open: true },
      { day_of_week: 3, open_time: '10:00', close_time: '18:30', is_open: true },
      { day_of_week: 4, open_time: '10:00', close_time: '18:30', is_open: true },
      { day_of_week: 5, open_time: '10:00', close_time: '18:30', is_open: true },
      { day_of_week: 6, open_time: '09:30', close_time: '18:30', is_open: true },
      { day_of_week: 0, open_time: '10:00', close_time: '16:00', is_open: false },
      { day_of_week: 1, open_time: '10:00', close_time: '18:30', is_open: false },
    ],
    breaks: [{ start_time: '14:30', end_time: '15:15' }],
    days_off: [],
    vacations: [],
    social_links: { instagram: 'elena_esthetic_rva' },
    rating: 4.96,
    review_count: 142,
    active: true
  }
];

export const INITIAL_CUSTOMERS: Customer[] = [
  {
    id: 'cust-1',
    name: 'David Rodriguez',
    phone: '(804) 555-0192',
    email: 'david.r@example.com',
    birthday: '1992-04-15',
    preferred_professional_id: 'prof-1',
    preferred_service_id: 'srv-2',
    notes: 'Likes high skin fade with #1.5 on top; sensitive skin on neck, prefers cold aloe aftershave.',
    total_visits: 14,
    total_spending: 672,
    last_visit: '2026-08-14',
    loyalty_points: 320,
    status: 'vip',
    referral_code: 'DAVID-RVA',
    created_at: '2025-01-10'
  },
  {
    id: 'cust-2',
    name: 'Sofia Martinez',
    phone: '(804) 555-0144',
    email: 'sofia.m@example.com',
    birthday: '1996-09-22',
    preferred_professional_id: 'prof-2',
    preferred_service_id: 'srv-6',
    notes: 'Long layers with face-framing fringe. Uses sulfate-free botanical shampoo.',
    total_visits: 8,
    total_spending: 490,
    last_visit: '2026-08-02',
    loyalty_points: 210,
    status: 'returning',
    referral_code: 'SOFIA-UNIDEX',
    created_at: '2025-03-18'
  },
  {
    id: 'cust-3',
    name: 'Marcus Washington',
    phone: '(804) 555-0178',
    email: 'marcus.w@example.com',
    birthday: '1988-11-05',
    preferred_professional_id: 'prof-3',
    preferred_service_id: 'srv-1',
    notes: 'Low taper fade, clean temple contour.',
    total_visits: 5,
    total_spending: 175,
    last_visit: '2026-08-10',
    loyalty_points: 125,
    status: 'active',
    referral_code: 'MARCUS-RICH',
    created_at: '2025-06-20'
  }
];

export const INITIAL_APPOINTMENTS: Appointment[] = [
  {
    id: 'apt-101',
    customer_id: 'cust-1',
    customer_name: 'David Rodriguez',
    customer_phone: '(804) 555-0192',
    customer_email: 'david.r@example.com',
    professional_id: 'prof-1',
    professional_name: 'Gustavo',
    service_id: 'srv-2',
    service_name: 'Skin Fade + Beard Sculpt & Steam',
    start_time: new Date(Date.now() + 2 * 3600 * 1000).toISOString(),
    end_time: new Date(Date.now() + 2.8 * 3600 * 1000).toISOString(),
    status: 'confirmed',
    payment_status: 'deposit_paid',
    deposit_amount: 10,
    total_amount: 48,
    notes: 'Usual high skin fade with beard shaping.',
    created_via: 'web',
    created_at: '2026-08-28T14:30:00Z',
    updated_at: '2026-08-28T14:30:00Z'
  },
  {
    id: 'apt-102',
    customer_id: 'cust-2',
    customer_name: 'Sofia Martinez',
    customer_phone: '(804) 555-0144',
    customer_email: 'sofia.m@example.com',
    professional_id: 'prof-2',
    professional_name: 'Yari',
    service_id: 'srv-6',
    service_name: 'Women Cut, Layering & Silk Blowout',
    start_time: new Date(Date.now() + 4 * 3600 * 1000).toISOString(),
    end_time: new Date(Date.now() + 5 * 3600 * 1000).toISOString(),
    status: 'confirmed',
    payment_status: 'deposit_paid',
    deposit_amount: 10,
    total_amount: 55,
    notes: 'Silk blowout for evening event.',
    created_via: 'ai_receptionist',
    created_at: '2026-08-28T15:10:00Z',
    updated_at: '2026-08-28T15:10:00Z'
  },
  {
    id: 'apt-103',
    customer_id: 'cust-3',
    customer_name: 'Marcus Washington',
    customer_phone: '(804) 555-0178',
    customer_email: 'marcus.w@example.com',
    professional_id: 'prof-3',
    professional_name: 'Carlos',
    service_id: 'srv-1',
    service_name: 'Master Haircut & Hot Towel',
    start_time: new Date(Date.now() + 6 * 3600 * 1000).toISOString(),
    end_time: new Date(Date.now() + 6.6 * 3600 * 1000).toISOString(),
    status: 'pending',
    payment_status: 'pending',
    deposit_amount: 10,
    total_amount: 35,
    notes: 'Taper fade with hot towel.',
    created_via: 'web',
    created_at: '2026-08-28T16:00:00Z',
    updated_at: '2026-08-28T16:00:00Z'
  }
];

export const INITIAL_WALKINS: WalkIn[] = [
  {
    id: 'walk-1',
    customer_name: 'Alejandro Ramos',
    customer_phone: '(804) 555-8831',
    service_id: 'srv-1',
    service_name: 'Master Haircut & Hot Towel',
    professional_id: 'prof-1',
    professional_name: 'Gustavo',
    arrival_time: '14:10',
    estimated_wait_minutes: 15,
    status: 'in_chair',
    notes: 'Prefers razor fade on sides.'
  },
  {
    id: 'walk-2',
    customer_name: 'Kevin Vance',
    customer_phone: '(804) 555-3391',
    service_id: 'srv-3',
    service_name: 'Signature Beard Sculpting & Razor',
    professional_name: 'First Available',
    arrival_time: '14:25',
    estimated_wait_minutes: 25,
    status: 'waiting',
    notes: 'Beard trim only.'
  },
  {
    id: 'walk-3',
    customer_name: 'Brandon Cole',
    customer_phone: '(804) 555-9012',
    service_id: 'srv-1',
    service_name: 'Master Haircut & Hot Towel',
    arrival_time: '14:40',
    estimated_wait_minutes: 40,
    status: 'waiting'
  }
];

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    name: 'Unidex Matte Sculpting Clay',
    name_es: 'Arcilla Mate Modeladora Unidex',
    slug: 'matte-sculpting-clay',
    description: 'High-hold, zero-shine matte finish infused with organic beeswax and kaolin clay. Re-workable throughout the day without flaking.',
    description_es: 'Fijación fuerte y acabado mate sin brillo, formulada con cera de abeja orgánica y caolín. Remoldeable durante todo el día sin residuos.',
    price: 24,
    images: ['https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=600'],
    category: 'styling',
    sku: 'UNI-CLAY-01',
    inventory: 28,
    low_stock_threshold: 5,
    featured: true,
    active: true
  },
  {
    id: 'prod-2',
    name: 'Gold Label Moroccan Argan Beard Oil',
    name_es: 'Aceite de Barba Argán Etiqueta Dorada',
    slug: 'argan-beard-oil',
    description: 'Nourishes coarse beard follicles, hydrates skin underneath, eliminates itchiness, and leaves a subtle cedarwood scent.',
    description_es: 'Nutre profundamente la barba, hidrata la piel subyacente, alivia la picazón y deja un sutil aroma a madera de cedro.',
    price: 22,
    images: ['https://images.unsplash.com/photo-1622286342621-4bd786c2447c?q=80&w=600'],
    category: 'beard_care',
    sku: 'UNI-BEARD-02',
    inventory: 19,
    low_stock_threshold: 4,
    featured: true,
    active: true
  },
  {
    id: 'prod-3',
    name: 'Keratin Botanical Clarifying Shampoo',
    name_es: 'Champú Clarificante de Keratina Botánica',
    slug: 'keratin-shampoo',
    description: 'Sulfate-free invigorating cleanser with tea tree extract and hydrolysed keratin to strengthen hair roots.',
    description_es: 'Limpiador vigorizante sin sulfatos con extracto de árbol de té y keratina hidrolizada para fortalecer la raíz.',
    price: 26,
    images: ['https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?q=80&w=600'],
    category: 'shampoo',
    sku: 'UNI-SHMP-03',
    inventory: 14,
    low_stock_threshold: 3,
    featured: true,
    active: true
  },
  {
    id: 'prod-4',
    name: 'Surgical Barber Shavette Razor & Blades',
    name_es: 'Navaja Shavette Quirúrgica y Cuchillas',
    slug: 'barber-razor-set',
    description: 'Stainless steel weighted shavette razor handle with 20 double-edge platinum replacement blades for razor-sharp at-home neck contouring.',
    description_es: 'Mango de navaja shavette en acero inoxidable equilibrado con paquete de 20 cuchillas de platino para contornos nítidos en casa.',
    price: 32,
    images: ['https://images.unsplash.com/photo-1599351431202-1e0f0137899a?q=80&w=600'],
    category: 'equipment',
    sku: 'UNI-RZ-04',
    inventory: 8,
    low_stock_threshold: 3,
    featured: false,
    active: true
  }
];

export const INITIAL_COUPONS: Coupon[] = [
  {
    id: 'coup-1',
    code: 'WELCOME5',
    discount_type: 'fixed',
    discount_value: 5,
    min_purchase: 30,
    expires_at: '2026-12-31',
    max_uses: 500,
    current_uses: 84,
    applicable_to: 'all',
    active: true
  },
  {
    id: 'coup-2',
    code: 'RICHMOND10',
    discount_type: 'percentage',
    discount_value: 10,
    min_purchase: 45,
    expires_at: '2026-10-31',
    max_uses: 200,
    current_uses: 36,
    applicable_to: 'services',
    active: true
  },
  {
    id: 'coup-3',
    code: 'VIPFADE',
    discount_type: 'fixed',
    discount_value: 10,
    min_purchase: 48,
    expires_at: '2026-11-30',
    max_uses: 100,
    current_uses: 22,
    applicable_to: 'services',
    active: true
  }
];

export const INITIAL_LOYALTY_REWARDS: LoyaltyReward[] = [
  {
    id: 'rew-1',
    points_required: 100,
    title: '$5 Off Any Service or Product',
    title_es: '$5 de Descuento en Servicio o Producto',
    description: 'Redeem 100 points for an instant $5 discount at checkout.',
    description_es: 'Canjea 100 puntos por $5 de descuento instantáneo en caja.',
    reward_type: 'discount_dollars',
    reward_value: 5
  },
  {
    id: 'rew-2',
    points_required: 250,
    title: 'Complimentary Signature Beard Sculpt or Facial',
    title_es: 'Perfilado de Barba o Facial de Regalo',
    description: 'Free beard detailing with hot towel or purifying charcoal facial.',
    description_es: 'Perfilado de barba gratuito con toalla caliente o facial purificante.',
    reward_type: 'free_service',
    reward_value: 25
  },
  {
    id: 'rew-3',
    points_required: 500,
    title: 'Free Master Haircut by Gustavo or Yari',
    title_es: 'Corte Maestro Gratuito por Gustavo o Yari',
    description: 'Full complimentary haircut with razor neck shave and styling.',
    description_es: 'Corte completo gratuito con navaja al cuello y peinado premium.',
    reward_type: 'free_service',
    reward_value: 35
  }
];

export const INITIAL_PROMOTIONS: Promotion[] = [
  {
    id: 'promo-1',
    title: 'Tuesday & Wednesday Master Fade Special',
    title_es: 'Especial de Fades: Martes y Miércoles',
    subtitle: 'Book any Haircut + Beard package and receive a complimentary Hot Steam Facial Mask.',
    subtitle_es: 'Agenda cualquier combo de Corte + Barba y recibe una Mascarilla de Vapor Facial de regalo.',
    code: 'MIDWEEK-GLOW',
    discount_text: 'Free $15 Facial Gift',
    tag: 'Limited Midweek Offer',
    expires_at: '2026-09-30',
    active: true,
    featured: true
  },
  {
    id: 'promo-2',
    title: 'Richmond Student & First Responder Discount',
    title_es: 'Descuento para Estudiantes y Primeros Respondientes',
    subtitle: 'Show your ID at checkout and enjoy 10% OFF all weekday appointments.',
    subtitle_es: 'Muestra tu identificación en caja y disfruta de 10% de descuento de lunes a jueves.',
    code: 'RVA-HERO10',
    discount_text: '10% OFF',
    tag: 'Community Perk',
    expires_at: '2026-12-31',
    active: true,
    featured: false
  }
];

export const INITIAL_REVIEWS: Review[] = [
  {
    id: 'rev-1',
    name: 'Hector Valenzuela',
    rating: 5,
    comment: 'Gustavo is hands down the most skilled master barber in Richmond. The taper and beard line are surgical. The shop is clean, stylish, and plays great music. Highly recommended!',
    service_name: 'Skin Fade + Beard Sculpt & Steam',
    professional_name: 'Gustavo',
    date: '2026-08-20',
    approved: true,
    featured: true,
    verified_client: true
  },
  {
    id: 'rev-2',
    name: 'Melissa Castillo',
    rating: 5,
    comment: 'Yari did an unbelievable job on my balayage and silk blowout! My hair feels healthier and looks vibrant. The online booking and AI reminder made everything so convenient.',
    service_name: 'Women Cut, Layering & Silk Blowout',
    professional_name: 'Yari',
    date: '2026-08-16',
    approved: true,
    featured: true,
    verified_client: true
  },
  {
    id: 'rev-3',
    name: 'Devon Miller',
    rating: 5,
    comment: 'Carlos gave me the cleanest burst fade I have ever had. The hot towel and neck razor finish is pure luxury. Will definitely be a regular here.',
    service_name: 'Master Haircut & Hot Towel',
    professional_name: 'Carlos',
    date: '2026-08-11',
    approved: true,
    featured: true,
    verified_client: true
  },
  {
    id: 'rev-4',
    name: 'Javier Morales',
    rating: 5,
    comment: 'Excelente atención de todo el equipo de El o Ella. La reserva en línea fue rapidísima y el trato de Gustavo es de primera. 100% recomendados.',
    service_name: 'Royal VIP Full Grooming Experience',
    professional_name: 'Gustavo',
    date: '2026-08-05',
    approved: true,
    featured: true,
    verified_client: true
  }
];

export const INITIAL_GALLERY: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Mid Skin Fade & Razor Taper',
    title_es: 'Mid Skin Fade y Taper a Navaja',
    category: 'fades',
    image_url: 'https://images.unsplash.com/photo-1621605815971-fbc98d665033?q=80&w=800',
    barber_id: 'prof-1',
    likes: 87,
    tags: ['Skin Fade', 'Razor Edge', 'Matte Clay']
  },
  {
    id: 'gal-2',
    title: 'Full Beard Sculpt & Hot Steam Finish',
    title_es: 'Diseño de Barba y Acabado con Vapor',
    category: 'beards',
    image_url: 'https://images.unsplash.com/photo-1622286342621-4bd786c2447c?q=80&w=800',
    barber_id: 'prof-1',
    likes: 124,
    tags: ['Beard Sculpt', 'Argan Oil', 'Hot Towel']
  },
  {
    id: 'gal-3',
    title: 'Dimensional Honey Balayage & Layers',
    title_es: 'Balayage Miel con Capas de Seda',
    category: 'beauty',
    image_url: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=800',
    barber_id: 'prof-2',
    likes: 145,
    tags: ['Balayage', 'Silk Blowout', 'Olaplex']
  },
  {
    id: 'gal-4',
    title: 'Urban Textured Crop & Burst Fade',
    title_es: 'Crop Texturizado y Burst Fade',
    category: 'haircuts',
    image_url: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?q=80&w=800',
    barber_id: 'prof-3',
    likes: 96,
    tags: ['Textured Crop', 'Burst Fade', 'Street Style']
  },
  {
    id: 'gal-5',
    title: 'Dramatic Beard & Hair Transformation',
    title_es: 'Transformación Completa de Corte y Barba',
    category: 'before_after',
    image_url: 'https://images.unsplash.com/photo-1599351431202-1e0f0137899a?q=80&w=800',
    before_image_url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=800',
    barber_id: 'prof-1',
    likes: 210,
    tags: ['Before After', 'VIP Package', 'Transformation']
  }
];

export const INITIAL_CONVERSATIONS: Conversation[] = [
  {
    id: 'conv-101',
    customer_id: 'cust-1',
    customer_name: 'David Rodriguez',
    customer_phone: '(804) 555-0192',
    channel: 'website',
    status: 'AI ACTIVE',
    last_message: 'Your appointment with Gustavo is confirmed for today at 3:30 PM!',
    last_updated: '2026-08-28T14:32:00Z',
    intent: 'Book Appointment',
    ai_actions_count: 3,
    messages: [
      {
        id: 'msg-1',
        sender: 'user',
        text: 'Hi, do you have any openings for a skin fade with Gustavo today afternoon?',
        timestamp: '2026-08-28T14:30:15Z'
      },
      {
        id: 'msg-2',
        sender: 'assistant',
        text: 'Welcome back, David! 👋 I found openings with Gustavo today at 3:30 PM, 5:00 PM, and 6:30 PM for your Skin Fade + Beard Sculpt ($48). Would you like me to book one of these times?',
        timestamp: '2026-08-28T14:30:30Z',
        tool_calls: [
          {
            name: 'check_availability',
            arguments: { professional_id: 'prof-1', service_id: 'srv-2', date: '2026-08-28' },
            result: { available_slots: ['15:30', '17:00', '18:30'] }
          }
        ]
      },
      {
        id: 'msg-3',
        sender: 'user',
        text: 'Let us do 3:30 PM please.',
        timestamp: '2026-08-28T14:31:00Z'
      },
      {
        id: 'msg-4',
        sender: 'assistant',
        text: 'Perfect! I have scheduled your appointment with Gustavo for today at 3:30 PM. A $10 deposit secures your chair, with $38 due at the shop. You can complete the deposit securely below.',
        timestamp: '2026-08-28T14:31:20Z',
        tool_calls: [
          {
            name: 'create_booking',
            arguments: { customer_name: 'David Rodriguez', customer_phone: '(804) 555-0192', professional_id: 'prof-1', service_id: 'srv-2', time: '15:30' },
            result: { appointment_id: 'apt-101', status: 'confirmed' }
          }
        ]
      }
    ]
  }
];

export const INITIAL_AI_ACTION_LOGS: AIActionLog[] = [
  {
    id: 'log-1',
    conversation_id: 'conv-101',
    action_name: 'check_availability',
    parameters: { professional_id: 'prof-1', date: '2026-08-28' },
    result: 'success',
    details: 'Returned 3 open afternoon slots.',
    timestamp: '2026-08-28T14:30:25Z'
  },
  {
    id: 'log-2',
    conversation_id: 'conv-101',
    action_name: 'create_booking',
    parameters: { service: 'Skin Fade + Beard Sculpt', time: '15:30', client: 'David Rodriguez' },
    result: 'success',
    details: 'Created appointment #apt-101 in database with $10 deposit session.',
    timestamp: '2026-08-28T14:31:18Z'
  }
];

export const INITIAL_AUTOMATION_JOBS: AutomationJob[] = [
  {
    id: 'auto-1',
    event: 'appointment.reminder_24h',
    recipient_name: 'David Rodriguez',
    recipient_contact: '(804) 555-0192',
    channel: 'sms',
    status: 'sent',
    body: 'El o Ella Estetica: Reminder for your haircut tomorrow at 3:30 PM with Gustavo at 4705 Walmsley Blvd. Reply C to confirm or R to reschedule.',
    scheduled_for: '2026-08-27T15:30:00Z',
    sent_at: '2026-08-27T15:30:05Z'
  },
  {
    id: 'auto-2',
    event: 'appointment.reminder_2h',
    recipient_name: 'David Rodriguez',
    recipient_contact: '(804) 555-0192',
    channel: 'sms',
    status: 'queued',
    body: 'El o Ella Estetica: See you in 2 hours at 3:30 PM with Gustavo! Ample parking available.',
    scheduled_for: '2026-08-28T13:30:00Z'
  },
  {
    id: 'auto-3',
    event: 'customer.reactivation',
    recipient_name: 'Marcus Washington',
    recipient_contact: 'marcus.w@example.com',
    channel: 'email',
    status: 'sent',
    subject: 'Time for a fresh taper? Special $5 off your return visit',
    body: 'Hey Marcus, it has been 18 days since your last visit. Book your favorite Master Haircut with Carlos and use code WELCOME5.',
    scheduled_for: '2026-08-26T10:00:00Z',
    sent_at: '2026-08-26T10:00:00Z'
  }
];
