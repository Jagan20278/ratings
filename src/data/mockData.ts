import { Content, Category } from '../types';

export const categories: Category[] = [
  {
    id: '1',
    name: 'Anime',
    type: 'anime',
    subcategories: ['Action', 'Romance', 'Comedy', 'Horror', 'Slice of Life', 'Fantasy', 'Sci-Fi']
  },
  {
    id: '2',
    name: 'Movies',
    type: 'movie',
    subcategories: ['Hollywood', 'Bollywood', 'Korean', 'Japanese', 'Chinese', 'French', 'Spanish']
  },
  {
    id: '3',
    name: 'TV Series',
    type: 'tv-series',
    subcategories: ['K-Drama', 'C-Drama', 'English Web Series', 'Japanese Drama', 'Thai Drama', 'Indian Series']
  }
];

export const mockContent: Content[] = [
  // Anime
  {
    id: '1',
    title: 'Attack on Titan',
    image: 'https://images.pexels.com/photos/3945313/pexels-photo-3945313.jpeg?auto=compress&cs=tinysrgb&w=300',
    genre: 'Action',
    year: 2013,
    description: 'Humanity fights for survival against giant humanoid Titans.',
    averageRating: 9.3,
    totalRatings: 15420,
    category: 'anime',
    subcategory: 'Action',
    comments: [
      {
        id: '1',
        userId: '1',
        userName: 'AnimeFan2024',
        rating: 10,
        comment: 'Absolutely incredible! The storytelling and animation are top-notch.',
        date: '2024-01-15'
      },
      {
        id: '2',
        userId: '2',
        userName: 'OtakuMaster',
        rating: 9,
        comment: 'One of the best anime series ever made. Highly recommend!',
        date: '2024-01-14'
      }
    ]
  },
  {
    id: '2',
    title: 'Your Name',
    image: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=300',
    genre: 'Romance',
    year: 2016,
    description: 'A supernatural romantic drama about body-swapping teenagers.',
    averageRating: 8.9,
    totalRatings: 8750,
    category: 'anime',
    subcategory: 'Romance',
    comments: [
      {
        id: '3',
        userId: '3',
        userName: 'RomanceLover',
        rating: 9,
        comment: 'Beautiful animation and touching story. Made me cry!',
        date: '2024-01-13'
      }
    ]
  },
  // Movies
  {
    id: '3',
    title: 'Avengers: Endgame',
    image: 'https://images.pexels.com/photos/7991579/pexels-photo-7991579.jpeg?auto=compress&cs=tinysrgb&w=300',
    genre: 'Action',
    year: 2019,
    description: 'The epic conclusion to the Infinity Saga.',
    averageRating: 8.7,
    totalRatings: 25000,
    category: 'movie',
    subcategory: 'Hollywood',
    language: 'English',
    comments: [
      {
        id: '4',
        userId: '4',
        userName: 'MarvelFan',
        rating: 9,
        comment: 'Perfect ending to an amazing journey!',
        date: '2024-01-12'
      }
    ]
  },
  {
    id: '4',
    title: 'Parasite',
    image: 'https://images.pexels.com/photos/3184338/pexels-photo-3184338.jpeg?auto=compress&cs=tinysrgb&w=300',
    genre: 'Thriller',
    year: 2019,
    description: 'A dark comedy thriller about class struggle.',
    averageRating: 9.1,
    totalRatings: 12400,
    category: 'movie',
    subcategory: 'Korean',
    language: 'Korean',
    comments: [
      {
        id: '5',
        userId: '5',
        userName: 'CinemaLover',
        rating: 10,
        comment: 'Masterpiece! Deserved every award it received.',
        date: '2024-01-11'
      }
    ]
  },
  // TV Series
  {
    id: '5',
    title: 'Squid Game',
    image: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=300',
    genre: 'Thriller',
    year: 2021,
    description: 'Desperate contestants compete in deadly childhood games.',
    averageRating: 8.8,
    totalRatings: 18900,
    category: 'tv-series',
    subcategory: 'K-Drama',
    language: 'Korean',
    comments: [
      {
        id: '6',
        userId: '6',
        userName: 'KDramaAddict',
        rating: 9,
        comment: 'Intense and thought-provoking. Could not stop watching!',
        date: '2024-01-10'
      }
    ]
  },
  {
    id: '6',
    title: 'Stranger Things',
    image: 'https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=300',
    genre: 'Sci-Fi',
    year: 2016,
    description: 'Kids in a small town encounter supernatural forces.',
    averageRating: 8.5,
    totalRatings: 22100,
    category: 'tv-series',
    subcategory: 'English Web Series',
    language: 'English',
    comments: [
      {
        id: '7',
        userId: '7',
        userName: 'SciFiFan',
        rating: 8,
        comment: 'Great nostalgia and amazing character development.',
        date: '2024-01-09'
      }
    ]
  }
];