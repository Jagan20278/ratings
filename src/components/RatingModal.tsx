import React, { useState } from 'react';
import { Content, Comment } from '../types';
import { X, Star, Send } from 'lucide-react';

interface RatingModalProps {
  content: Content | null;
  isOpen: boolean;
  onClose: () => void;
  onSubmitRating: (contentId: string, rating: number, comment: string) => void;
  user: { name: string; isAuthenticated: boolean } | null;
}

export const RatingModal: React.FC<RatingModalProps> = ({
  content,
  isOpen,
  onClose,
  onSubmitRating,
  user,
}) => {
  const [selectedRating, setSelectedRating] = useState(0);
  const [comment, setComment] = useState('');
  const [hoveredRating, setHoveredRating] = useState(0);

  if (!isOpen || !content) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedRating > 0 && user?.isAuthenticated) {
      onSubmitRating(content.id, selectedRating, comment);
      setSelectedRating(0);
      setComment('');
      onClose();
    }
  };

  const renderStars = (rating: number) => {
    const stars = [];
    for (let i = 1; i <= 10; i++) {
      stars.push(
        <Star
          key={i}
          className={`w-8 h-8 cursor-pointer transition-all ${
            i <= (hoveredRating || selectedRating)
              ? 'fill-yellow-400 text-yellow-400'
              : 'text-gray-300 hover:text-yellow-300'
          }`}
          onClick={() => setSelectedRating(i)}
          onMouseEnter={() => setHoveredRating(i)}
          onMouseLeave={() => setHoveredRating(0)}
        />
      );
    }
    return stars;
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b">
          <h2 className="text-xl font-bold text-gray-900">Rate & Review</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content Info */}
        <div className="p-6 border-b">
          <div className="flex items-start space-x-4">
            <img
              src={content.image}
              alt={content.title}
              className="w-20 h-28 object-cover rounded-lg"
            />
            <div>
              <h3 className="text-lg font-semibold text-gray-900">{content.title}</h3>
              <p className="text-sm text-gray-600 mb-2">{content.description}</p>
              <div className="flex items-center space-x-4 text-sm text-gray-500">
                <span>{content.genre}</span>
                <span>•</span>
                <span>{content.year}</span>
                {content.language && (
                  <>
                    <span>•</span>
                    <span>{content.language}</span>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Rating Form */}
        {user?.isAuthenticated ? (
          <form onSubmit={handleSubmit} className="p-6">
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Your Rating (1-10)
              </label>
              <div className="flex items-center space-x-1 mb-2">
                {renderStars(selectedRating)}
              </div>
              <p className="text-sm text-gray-500">
                {hoveredRating || selectedRating > 0
                  ? `${hoveredRating || selectedRating}/10`
                  : 'Click to rate'}
              </p>
            </div>

            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Your Review (Optional)
              </label>
              <textarea
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Share your thoughts about this content..."
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none"
                rows={4}
              />
            </div>

            <button
              type="submit"
              disabled={selectedRating === 0}
              className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white py-3 px-4 rounded-lg hover:from-purple-700 hover:to-blue-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed font-medium flex items-center justify-center space-x-2"
            >
              <Send className="w-5 h-5" />
              <span>Submit Rating</span>
            </button>
          </form>
        ) : (
          <div className="p-6 text-center">
            <p className="text-gray-600 mb-4">Please login to rate and review content.</p>
            <button
              onClick={onClose}
              className="bg-gradient-to-r from-purple-600 to-blue-600 text-white py-2 px-6 rounded-lg hover:from-purple-700 hover:to-blue-700 transition-all"
            >
              Close
            </button>
          </div>
        )}

        {/* Existing Comments */}
        {content.comments.length > 0 && (
          <div className="border-t">
            <div className="p-6">
              <h4 className="text-lg font-semibold text-gray-900 mb-4">
                Recent Reviews ({content.comments.length})
              </h4>
              <div className="space-y-4 max-h-60 overflow-y-auto">
                {content.comments.map((comment: Comment) => (
                  <div key={comment.id} className="bg-gray-50 p-4 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium text-gray-900">{comment.userName}</span>
                      <div className="flex items-center space-x-1">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        <span className="text-sm font-medium">{comment.rating}/10</span>
                      </div>
                    </div>
                    <p className="text-gray-700 text-sm mb-2">{comment.comment}</p>
                    <p className="text-xs text-gray-500">{comment.date}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};