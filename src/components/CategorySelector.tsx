import React from 'react';
import { Category } from '../types';
import { Film, Tv, Zap } from 'lucide-react';

interface CategorySelectorProps {
  categories: Category[];
  selectedCategory: string;
  onCategorySelect: (categoryId: string) => void;
  selectedSubcategory: string;
  onSubcategorySelect: (subcategory: string) => void;
}

export const CategorySelector: React.FC<CategorySelectorProps> = ({
  categories,
  selectedCategory,
  onCategorySelect,
  selectedSubcategory,
  onSubcategorySelect,
}) => {
  const getCategoryIcon = (type: string) => {
    switch (type) {
      case 'anime':
        return <Zap className="w-5 h-5" />;
      case 'movie':
        return <Film className="w-5 h-5" />;
      case 'tv-series':
        return <Tv className="w-5 h-5" />;
      default:
        return <Film className="w-5 h-5" />;
    }
  };

  const selectedCategoryData = categories.find(cat => cat.id === selectedCategory);

  return (
    <div className="bg-white shadow-md border-b border-gray-100">
      <div className="container mx-auto px-4 py-6">
        {/* Main Categories */}
        <div className="flex flex-wrap gap-4 mb-6">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => onCategorySelect(category.id)}
              className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-medium transition-all transform hover:scale-105 ${
                selectedCategory === category.id
                  ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {getCategoryIcon(category.type)}
              <span>{category.name}</span>
            </button>
          ))}
        </div>

        {/* Subcategories */}
        {selectedCategoryData?.subcategories && (
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => onSubcategorySelect('')}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                selectedSubcategory === ''
                  ? 'bg-purple-100 text-purple-800 ring-2 ring-purple-300'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              All
            </button>
            {selectedCategoryData.subcategories.map((subcategory) => (
              <button
                key={subcategory}
                onClick={() => onSubcategorySelect(subcategory)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  selectedSubcategory === subcategory
                    ? 'bg-purple-100 text-purple-800 ring-2 ring-purple-300'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {subcategory}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};