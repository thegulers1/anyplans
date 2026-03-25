export type BudgetLevel = 'budget' | 'moderate' | 'premium';
export type GroupType = 'solo' | 'couple' | 'friends' | 'family';
export type PlanDuration = 'half_day' | 'full_day';
export type TimeSlot = 'morning' | 'afternoon' | 'evening' | 'night';
export type VenueStatus = 'active' | 'pending' | 'inactive';
export type ActivityType = 'venue_visit' | 'route' | 'activity';
export type UserAction = 'visited' | 'liked' | 'skipped' | 'saved';
export type NotificationType = 'plan_ready' | 'new_follower' | 'post_like' | 'post_comment';
export type PromotionType = 'featured' | 'priority';
export type SuggestionStatus = 'pending' | 'approved' | 'rejected';

export interface User {
  id: string;
  phone?: string;
  email?: string;
  username: string;
  full_name: string;
  avatar_url?: string;
  bio?: string;
  is_18_plus: boolean;
  is_verified: boolean;
  followers_count: number;
  following_count: number;
  posts_count: number;
  created_at: string;
}

export interface UserPreferences {
  id: string;
  user_id: string;
  food_types: string[];
  activities: string[];
  dietary_restrictions: string[];
  budget_level: BudgetLevel;
  group_type: GroupType;
  preferred_plan_duration: PlanDuration;
  wake_time: string; // "08:00"
  updated_at: string;
}

export interface City {
  id: string;
  name: string;
  country: string;
  timezone: string;
  is_active: boolean;
}

export interface VenueCategory {
  id: string;
  name: string;
  icon: string;
  parent_id?: string;
}

export interface Venue {
  id: string;
  name: string;
  description: string;
  city_id: string;
  category_id: string;
  latitude: number;
  longitude: number;
  address: string;
  phone?: string;
  website?: string;
  google_place_id?: string;
  price_level: BudgetLevel;
  is_indoor: boolean;
  is_outdoor: boolean;
  is_18_plus: boolean;
  is_halal: boolean;
  is_vegetarian_friendly: boolean;
  is_vegan_friendly: boolean;
  is_gluten_free_friendly: boolean;
  suitable_for: GroupType[];
  best_time_of_day: TimeSlot[];
  tags: string[];
  status: VenueStatus;
  submitted_by?: string;
  is_promoted: boolean;
  promoted_until?: string;
  photos: string[];
  average_rating: number;
  review_count: number;
  created_at: string;
  updated_at: string;
  // relations
  city?: City;
  category?: VenueCategory;
}

export interface VenueHours {
  id: string;
  venue_id: string;
  day_of_week: number; // 0=Pazartesi, 6=Pazar
  open_time: string;
  close_time: string;
  is_closed: boolean;
}

export interface Plan {
  id: string;
  user_id: string;
  title: string;
  plan_date: string;
  duration: PlanDuration;
  weather_condition: string;
  is_edited: boolean;
  created_at: string;
  // relations
  items?: PlanItem[];
}

export interface PlanItem {
  id: string;
  plan_id: string;
  venue_id?: string;
  order_index: number;
  time_slot: TimeSlot;
  estimated_time: string;
  description: string;
  activity_type: ActivityType;
  route_data?: Record<string, unknown>;
  created_at: string;
  // relations
  venue?: Venue;
}

export interface Post {
  id: string;
  user_id: string;
  venue_id: string;
  plan_id?: string;
  caption: string;
  photos: string[];
  is_check_in: boolean;
  likes_count: number;
  comments_count: number;
  created_at: string;
  // relations
  user?: User;
  venue?: Venue;
}

export interface PostComment {
  id: string;
  post_id: string;
  user_id: string;
  content: string;
  created_at: string;
  user?: User;
}

export interface Notification {
  id: string;
  user_id: string;
  type: NotificationType;
  data: Record<string, unknown>;
  is_read: boolean;
  created_at: string;
}

export interface VenueSuggestion {
  id: string;
  submitted_by: string;
  name: string;
  category_id: string;
  city_id: string;
  description: string;
  address: string;
  status: SuggestionStatus;
  reviewed_by?: string;
  created_at: string;
}
