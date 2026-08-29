export interface BusinessConfig {
  name: string;
  tagline: string;
  tagline_es: string;
  phone: string;
  phone_raw: string;
  secondary_phone?: string;
  email: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  full_address: string;
  google_maps_url: string;
  google_review_url: string;
  whatsapp_number: string;
  whatsapp_link: string;
  instagram_url: string;
  facebook_url: string;
  tiktok_url: string;
  hours_summary: {
    en: string;
    es: string;
  };
  weekly_hours: {
    day: string;
    day_es: string;
    hours: string;
    is_open: boolean;
  }[];
  tax_rate: number;
  currency: string;
  currency_symbol: string;
  booking_deposit_type: 'none' | 'fixed' | 'percentage';
  booking_deposit_value: number; // e.g. 10 for $10 fixed deposit
  cancellation_window_hours: number;
  loyalty: {
    points_per_dollar: number;
    signup_bonus: number;
    referral_reward_points: number;
    referral_friend_discount: number; // $ off
  };
}

export const BUSINESS_CONFIG: BusinessConfig = {
  name: "El o Ella Estetica Unidex",
  tagline: "Master Barbering, Precision Cuts & Luxury Beauty Care",
  tagline_es: "Barbería de Alta Precisión, Cortes Maestros y Cuidado de Belleza",
  phone: "(804) 440-5800",
  phone_raw: "18044405800",
  secondary_phone: "(804) 939-2005",
  email: "contact@eloellaestetica.com",
  address: "4705 Walmsley Blvd",
  city: "Richmond",
  state: "VA",
  zip: "23234",
  full_address: "4705 Walmsley Blvd, Richmond, VA 23234",
  google_maps_url: "https://maps.google.com/?q=4705+Walmsley+Blvd,+Richmond,+VA+23234",
  google_review_url: "https://g.page/r/eloellaestetica/review",
  whatsapp_number: "18044405800",
  whatsapp_link: "https://wa.me/18044405800?text=Hello%20El%20o%20Ella%20Estetica%20Unidex!%20I%20would%20like%20to%20book%20an%20appointment.",
  instagram_url: "https://instagram.com/eloella_estetica_unidex",
  facebook_url: "https://facebook.com/eloellaesteticaunidex",
  tiktok_url: "https://tiktok.com/@eloellaestetica",
  hours_summary: {
    en: "Mon – Sat: 9:30 AM – 7:30 PM | Sun: 10:00 AM – 4:00 PM",
    es: "Lun – Sáb: 9:30 AM – 7:30 PM | Dom: 10:00 AM – 4:00 PM"
  },
  weekly_hours: [
    { day: "Monday", day_es: "Lunes", hours: "9:30 AM – 7:30 PM", is_open: true },
    { day: "Tuesday", day_es: "Martes", hours: "9:30 AM – 7:30 PM", is_open: true },
    { day: "Wednesday", day_es: "Miércoles", hours: "9:30 AM – 7:30 PM", is_open: true },
    { day: "Thursday", day_es: "Jueves", hours: "9:30 AM – 7:30 PM", is_open: true },
    { day: "Friday", day_es: "Viernes", hours: "9:30 AM – 7:30 PM", is_open: true },
    { day: "Saturday", day_es: "Sábado", hours: "9:30 AM – 7:30 PM", is_open: true },
    { day: "Sunday", day_es: "Domingo", hours: "10:00 AM – 4:00 PM", is_open: true }
  ],
  tax_rate: 0.053,
  currency: "USD",
  currency_symbol: "$",
  booking_deposit_type: "fixed",
  booking_deposit_value: 10,
  cancellation_window_hours: 4,
  loyalty: {
    points_per_dollar: 1,
    signup_bonus: 50,
    referral_reward_points: 100,
    referral_friend_discount: 5
  }
};
