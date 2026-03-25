export type RoomCategory = "luxury" | "deluxe" | "suite";

export interface Room {
  id: string;
  name: string;
  category: RoomCategory;
  description: string;
  basePrice: number;
  size: string;
  occupancy: string;
  images: string[];
  video: string;
}

export interface Amenity {
  id: string;
  title: string;
  description: string;
  icon: "sparkles" | "waves" | "dumbbell" | "utensils";
}

export interface Testimonial {
  id: string;
  guestName: string;
  role: string;
  quote: string;
  rating: number;
  avatar: string;
}

export interface GalleryItem {
  id: string;
  type: "image" | "video";
  src: string;
  title: string;
  ratio: "portrait" | "landscape" | "square";
}

export interface Attraction {
  id: string;
  name: string;
  distance: string;
  travelTime: string;
}

export interface TimelineItem {
  year: string;
  title: string;
  description: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface ChatMessage {
  id: string;
  sender: "user" | "assistant";
  text: string;
}

export interface BookingRequestPayload {
  roomId: string;
  checkIn: string;
  checkOut: string;
  nights: number;
  guests: number;
  total: number;
}

export interface BookingResponsePayload {
  success: boolean;
  confirmationCode?: string;
  message?: string;
}

export interface ConciergeRequestPayload {
  message: string;
}

export interface ConciergeResponsePayload {
  success: boolean;
  reply: string;
}
