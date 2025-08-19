export interface Content {
  id: string;
  title: string;
  image: string;
  genre: string;
  year: number;
  description: string;
  averageRating: number;
  totalRatings: number;
  category: 'anime' | 'movie' | 'tv-series';
  subcategory?: string;
  language?: string;
  comments: Comment[];
}

export interface Comment {
  id: string;
  userId: string;
  userName: string;
  rating: number;
  comment: string;
  date: string;
}

export interface User {
  id: string;
  name: string;
  phone: string;
  isAuthenticated: boolean;
}

export interface Category {
  id: string;
  name: string;
  type: 'anime' | 'movie' | 'tv-series';
  subcategories?: string[];
}