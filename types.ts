export interface Destination {
  id: string;
  name: string;
  category: 'Hills' | 'Beaches' | 'Heritage' | 'Adventure' | 'Spiritual';
  description: string;
  bestTime: string;
  budget: string;
  imageUrl: string;
  activities: string[];
}

export interface BookingFormData {
  name: string;
  phone: string;
  email: string;
  destination: string;
  dates: string;
  travelers: number;
  budgetRange: string;
  message: string;
}

export interface ItineraryDay {
  day: number;
  title: string;
  activities: string[];
  meals: string;
}

export interface GeneratedItinerary {
  destination: string;
  overview: string;
  itinerary: ItineraryDay[];
}
