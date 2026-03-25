export const FOOD_TYPES = [
  { id: 'turkish', label: 'Türk Mutfağı' },
  { id: 'world', label: 'Dünya Mutfağı' },
  { id: 'asian', label: 'Asya' },
  { id: 'fastfood', label: 'Fast Food' },
  { id: 'seafood', label: 'Deniz Ürünleri' },
  { id: 'vegetarian', label: 'Vejetaryen' },
  { id: 'dessert', label: 'Tatlı & Pastane' },
  { id: 'cafe', label: 'Kafe & Kahve' },
] as const;

export const ACTIVITY_TYPES = [
  { id: 'culture', label: 'Kültür & Sanat' },
  { id: 'nature', label: 'Doğa & Yürüyüş' },
  { id: 'sports', label: 'Spor' },
  { id: 'nightlife', label: 'Gece Hayatı' },
  { id: 'shopping', label: 'Alışveriş' },
  { id: 'history', label: 'Tarih' },
  { id: 'entertainment', label: 'Eğlence' },
  { id: 'wellness', label: 'Wellness & Spa' },
] as const;

export const DIETARY_RESTRICTIONS = [
  { id: 'none', label: 'Yok' },
  { id: 'vegetarian', label: 'Vejetaryen' },
  { id: 'vegan', label: 'Vegan' },
  { id: 'halal', label: 'Helal' },
  { id: 'gluten_free', label: 'Glutensiz' },
] as const;

export const BUDGET_LEVELS = [
  { id: 'budget', label: 'Ekonomik', description: 'Uygun fiyatlı mekanlar' },
  { id: 'moderate', label: 'Orta', description: 'Makul fiyatlı mekanlar' },
  { id: 'premium', label: 'Premium', description: 'Üst segment mekanlar' },
] as const;

export const GROUP_TYPES = [
  { id: 'solo', label: 'Yalnız', icon: '🧍' },
  { id: 'couple', label: 'Çift', icon: '👫' },
  { id: 'friends', label: 'Arkadaş Grubu', icon: '👥' },
  { id: 'family', label: 'Aile', icon: '👨‍👩‍👧‍👦' },
] as const;

export const VENUE_CATEGORIES = [
  { id: 'cafe', label: 'Kafe', icon: '☕' },
  { id: 'restaurant', label: 'Restoran', icon: '🍽️' },
  { id: 'bar', label: 'Bar', icon: '🍸' },
  { id: 'museum', label: 'Müze', icon: '🏛️' },
  { id: 'park', label: 'Park & Bahçe', icon: '🌿' },
  { id: 'gallery', label: 'Galeri', icon: '🎨' },
  { id: 'activity', label: 'Aktivite', icon: '🎯' },
  { id: 'shopping', label: 'Alışveriş', icon: '🛍️' },
  { id: 'nightlife', label: 'Gece Hayatı', icon: '🎵' },
  { id: 'wellness', label: 'Wellness', icon: '🧘' },
  { id: 'sports', label: 'Spor', icon: '⚽' },
  { id: 'other', label: 'Diğer', icon: '📍' },
] as const;

export const COLORS = {
  primary: '#FF6B35',
  secondary: '#1A1A2E',
  background: '#FAFAFA',
  backgroundDark: '#121212',
  surface: '#FFFFFF',
  surfaceDark: '#1E1E1E',
  text: '#1A1A1A',
  textDark: '#F5F5F5',
  textMuted: '#888888',
  border: '#E8E8E8',
  borderDark: '#333333',
  success: '#4CAF50',
  error: '#F44336',
  warning: '#FF9800',
} as const;
