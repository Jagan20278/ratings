import React from 'react';
import { Content } from '../types';
import { Star, MessageCircle, Users } from 'lucide-react';

interface ContentCardProps {
  content: Content;
  onRate: (content: Content) => void;
}

export const ContentCard: React.FC<ContentCardProps> = ({ content, onRate }) => {
  const renderStars = (rating: number) => {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    const stars = [];

    for (let i = 0; i < fullStars; i++) {
      stars.push(
        <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
      );
    }

    if (hasHalfStar) {
      stars.push(
        <Star key="half" className="w-4 h-4 fill-yellow-400 text-yellow-400 opacity-50" />
      );
    }

    const remainingStars = 10 - Math.ceil(rating);
    for (let i = 0; i < remainingStars; i++) {
      stars.push(
        <Star key={`empty-${i}`} className="w-4 h-4 text-gray-300" />
      );
    }

    return stars;
  };

  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all transform hover:scale-105 overflow-hidden">
      <div className="relative">
        <img
          src={content.image}
          alt={content.title}
          className="w-full h-48 object-cover"
        />
        <div className="absolute top-2 right-2 bg-black bg-opacity-75 text-white px-2 py-1 rounded text-xs">
          {content.year}
        </div>
      </div>
      
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-1">
          {content.title}
        </h3>
        
        <p className="text-sm text-gray-600 mb-3 line-clamp-2">
          {content.description}
        </p>
        
        <div className="flex items-center justify-between mb-3">
          <span className="bg-gradient-to-r from-purple-100 to-blue-100 text-purple-800 text-xs px-2 py-1 rounded-full">
            {content.genre}
          </span>
          {content.language && (
            <span className="text-xs text-gray-500">
              {content.language}
            </span>
          )}
        </div>
        
        <div className="flex items-center mb-3">
          <div className="flex items-center space-x-1">
            {renderStars(content.averageRating).slice(0, 5)}
          </div>
          <span className="ml-2 text-sm font-medium text-gray-900">
            {content.averageRating}/10
          </span>
        </div>
        
        <div className="flex items-center justify-between text-xs text-gray-500 mb-4">
          <div className="flex items-center space-x-1">
            <Users className="w-4 h-4" />
            <span>{content.totalRatings.toLocaleString()} ratings</span>
          </div>
          <div className="flex items-center space-x-1">
            <MessageCircle className="w-4 h-4" />
            <span>{content.comments.length} comments</span>
          </div>
        </div>
        
        <button
          onClick={() => onRate(content)}
          className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white py-2 px-4 rounded-lg hover:from-purple-700 hover:to-blue-700 transition-all transform hover:scale-105 font-medium"
        >
          Rate & Review
        </button>
      </div>
    </div>
  );
};