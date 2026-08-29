export type UserRole = 'ADMIN' | 'MANAGER' | 'STAFF' | 'CUSTOMER';

export interface User {
  id: string;
  email: string;
  name: string;
  phone?: string;
  role: UserRole;
  avatar?: string;
  created_at: string;
}

export type ServiceCategory = 'hair' | 'barber' | 'beard' | 'beauty' | 'kids' | 'packages' | 'other';

export interface Service {
  id: string;
  name: string;
  name_es: string;
  slug: string;
  description: string;
  description_es: string;
  price: number;
  duration: number; // in minutes
  category: ServiceCategory;
  image: string;
  active: boolean;
  featured: boolean;
  available_professionals: string[]; // professional IDs
}

export interface WorkingHours {
  day_of_week: number; // 0: Sunday, 1: Monday, ... 6: Saturday
  open_time: string;   // '09:30'
  close_time: string;  // '19:30'
  is_open: boolean;
}

export interface BreakTime {
  start_time: string; // '14:00'
  end_time: string;   // '14:45'
}

export interface Professional {
  id: string;
  name: string;
  title: string;
  title_es: string;
  photo: string;
  bio: string;
  bio_es: string;
  specialties: string[];
  services: string[]; // service IDs
  schedule: WorkingHours[];
  breaks: BreakTime[];
  days_off: string[]; // YYYY-MM-DD
  vacations: { start_date: string; end_date: string; reason?: string }[];
  social_links: {
    instagram?: string;
    facebook?: string;
    tiktok?: string;
  };
  rating: number;
  review_count: number;
  active: boolean;
}

export type AppointmentStatus = 'pending' | 'confirmed' | 'completed' | 'cancelled' | 'no_show';
export type PaymentStatus = 'pending' | 'deposit_paid' | 'paid' | 'refunded' | 'failed';

export interface Appointment {
  id: string;
  customer_id: string;
  customer_name: string;
  customer_phone: string;
  customer_email: string;
  professional_id: string;
  professional_name: string;
  service_id: string;
  service_name: string;
  start_time: string; // ISO 8601
  end_time: string;   // ISO 8601
  status: AppointmentStatus;
  payment_status: PaymentStatus;
  deposit_amount: number;
  total_amount: number;
  notes?: string;
  created_via: 'web' | 'ai_receptionist' | 'admin' | 'walkin';
  created_at: string;
  updated_at: string;
}

export type WalkInStatus = 'waiting' | 'in_chair' | 'completed' | 'cancelled';

export interface WalkIn {
  id: string;
  customer_name: string;
  customer_phone?: string;
  service_id: string;
  service_name: string;
  professional_id?: string;
  professional_name?: string;
  arrival_time: string;
  estimated_wait_minutes: number;
  status: WalkInStatus;
  notes?: string;
}

export type CustomerStatus = 'new' | 'active' | 'returning' | 'inactive' | 'vip';

export interface Customer {
  id: string;
  name: string;
  phone: string;
  email: string;
  birthday?: string; // YYYY-MM-DD
  preferred_professional_id?: string;
  preferred_service_id?: string;
  notes?: string;
  total_visits: number;
  total_spending: number;
  total_spent?: number;
  last_visit?: string;
  next_appointment?: string;
  loyalty_points: number;
  status: CustomerStatus;
  vip_level?: string;
  referral_code: string;
  referred_by?: string;
  created_at: string;
}

export interface Product {
  id: string;
  name: string;
  name_es: string;
  slug: string;
  description: string;
  description_es: string;
  price: number;
  sale_price?: number;
  images: string[];
  category: 'styling' | 'beard_care' | 'shampoo' | 'accessories' | 'equipment';
  sku: string;
  inventory: number;
  low_stock_threshold: number;
  featured: boolean;
  active: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Order {
  id: string;
  customer_id?: string;
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  items: {
    product_id: string;
    name: string;
    price: number;
    quantity: number;
  }[];
  subtotal: number;
  tax: number;
  discount: number;
  total: number;
  status: 'pending' | 'paid' | 'fulfilled' | 'cancelled';
  payment_method: 'stripe' | 'in_store';
  created_at: string;
}

export interface Coupon {
  id: string;
  code: string;
  discount_type: 'percentage' | 'fixed';
  discount_value: number;
  min_purchase?: number;
  expires_at?: string;
  max_uses?: number;
  current_uses: number;
  applicable_to: 'all' | 'services' | 'products';
  active: boolean;
}

export interface LoyaltyReward {
  id: string;
  points_required: number;
  title: string;
  title_es: string;
  description: string;
  description_es: string;
  reward_type: 'discount_dollars' | 'free_service' | 'percentage_off';
  reward_value: number; // e.g. $5 or service id or 20%
}

export interface LoyaltyTransaction {
  id: string;
  customer_id: string;
  points: number; // positive or negative
  type: 'earned_booking' | 'earned_product' | 'redeemed' | 'referral_bonus' | 'manual_adjustment';
  description: string;
  created_at: string;
}

export interface Promotion {
  id: string;
  title: string;
  title_es: string;
  subtitle: string;
  subtitle_es: string;
  code?: string;
  discount_text: string;
  tag: string;
  image?: string;
  expires_at: string;
  active: boolean;
  featured: boolean;
}

export interface Review {
  id: string;
  name: string;
  author_name?: string;
  rating: number; // 1-5
  comment: string;
  service_name?: string;
  professional_name?: string;
  date: string;
  approved: boolean;
  featured: boolean;
  verified_client: boolean;
  verified?: boolean;
}

export interface GalleryItem {
  id: string;
  title: string;
  title_es: string;
  category: 'haircuts' | 'fades' | 'beards' | 'before_after' | 'beauty' | 'styles';
  image_url: string;
  before_image_url?: string;
  barber_id?: string;
  likes: number;
  tags: string[];
}

export interface WaitlistEntry {
  id: string;
  customer_name: string;
  customer_phone: string;
  customer_email: string;
  service_id: string;
  service_name: string;
  professional_id?: string;
  professional_name?: string;
  preferred_date: string;
  time_preference: 'morning' | 'afternoon' | 'evening' | 'any';
  notes?: string;
  status: 'waiting' | 'notified' | 'booked' | 'expired';
  created_at: string;
}

export interface ConversationMessage {
  id: string;
  sender: 'user' | 'assistant' | 'system' | 'human_agent';
  text: string;
  timestamp: string;
  tool_calls?: {
    name: string;
    arguments: Record<string, any>;
    result?: any;
  }[];
  appointment_preview?: Partial<Appointment>;
}

export interface Conversation {
  id: string;
  customer_id?: string;
  customer_name: string;
  customer_phone?: string;
  channel: 'website' | 'whatsapp' | 'sms';
  status: 'AI ACTIVE' | 'WAITING FOR HUMAN' | 'HUMAN ACTIVE' | 'CLOSED';
  last_message: string;
  last_updated: string;
  intent?: string;
  messages: ConversationMessage[];
  ai_actions_count: number;
  human_handoff_reason?: string;
  human_handoff_requested?: boolean;
}

export interface AIActionLog {
  id: string;
  conversation_id: string;
  action_name: string;
  parameters: Record<string, any>;
  result: 'success' | 'failed' | 'requires_action';
  details?: string;
  timestamp: string;
}

export interface AutomationJob {
  id: string;
  event: string;
  recipient_name: string;
  recipient_contact: string;
  channel: 'email' | 'sms' | 'whatsapp';
  status: 'queued' | 'sent' | 'failed' | 'simulated';
  subject?: string;
  body: string;
  scheduled_for: string;
  sent_at?: string;
}

export interface AnalyticsSummary {
  today_revenue: number;
  weekly_revenue: number;
  monthly_revenue: number;
  today_appointments: number;
  completed_appointments: number;
  cancelled_appointments: number;
  no_show_appointments: number;
  new_customers: number;
  returning_customers: number;
  ai_conversations_total: number;
  ai_bookings_total: number;
  ai_conversion_rate: number;
  human_handoffs: number;
  low_stock_count: number;
  pending_payments: number;
  top_services: { name: string; count: number; revenue: number }[];
  professional_performance: { name: string; appointments: number; revenue: number; rating: number }[];
}
