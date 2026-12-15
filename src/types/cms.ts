export interface SiteSettings {
  id: number;
  hero_title: string;
  hero_subtitle: string;
  hero_image_url: string;
  zalo_link: string;
  phone_number: string;
  messenger_link: string;
  office_address: string;
  maps_embed_url: string;
  updated_at?: string;
}

export interface Advisor {
  id: string;
  sort_order: number;
  full_name: string;
  title: string;
  agent_code: string;
  bio: string;
  avatar_url: string;
  phone: string;
  zalo_link: string;
}

export interface Solution {
  id: string;
  sort_order: number;
  title: string;
  image_url: string;
  highlights: string[];
  is_active: boolean;
}

export interface MediaItem {
  id: string;
  media_type: "image" | "video";
  title: string;
  published_date: string;
  description: string;
  media_url: string;
  thumbnail_url: string;
  sort_order: number;
  created_at?: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  sort_order: number;
}

export interface LeadItem {
  id: string;
  full_name: string;
  phone: string;
  birth_year: string | null;
  solution_interest: string;
  preferred_advisor: string;
  status: "new" | "contacted";
  created_at: string;
}

export interface LandingPageData {
  settings: SiteSettings;
  advisors: Advisor[];
  solutions: Solution[];
  mediaItems: MediaItem[];
  faqs: FaqItem[];
}
