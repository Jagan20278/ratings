import React, { useState, useMemo } from 'react';
import { Header } from './components/Header';
import { CategorySelector } from './components/CategorySelector';
import { ContentCard } from './components/ContentCard';
import { RatingModal } from './components/RatingModal';
import { AuthModal } from './components/AuthModal';
import { categories, mockContent } from './data/mockData';
import { Content, User } from './types';

function App() {
  const [selectedCategory, setSelectedCategory] = useState('1');
  const [selectedSubcategory, setSelectedSubcategory] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedContent, setSelectedContent] = useState<Content | null>(null);
  const [isRatingModalOpen, setIsRatingModalOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [content, setContent] = useState(mockContent);

  const filteredContent = useMemo(() => {
    const selectedCat = categories.find(cat => cat.id === selectedCategory);
    if (!selectedCat) return [];

    return content.filter(item => {
      // Filter by category
      if (item.category !== selectedCat.type) return false;
      
      // Filter by subcategory
      if (selectedSubcategory && item.subcategory !== selectedSubcategory) return false;
      
      // Filter by search query
      if (searchQuery && !item.title.toLowerCase().includes(searchQuery.toLowerCase())) return false;
      
      return true;
    });
  }, [selectedCategory, selectedSubcategory, searchQuery, content]);

  const handleRateContent = (content: Content) => {
    if (!user?.isAuthenticated) {
      setIsAuthModalOpen(true);
      return;
    }
    setSelectedContent(content);
    setIsRatingModalOpen(true);
  };

  const handleSubmitRating = (contentId: string, rating: number, comment: string) => {
    if (!user) return;

    const newComment = {
      id: Date.now().toString(),
      userId: user.id,
      userName: user.name,
      rating,
      comment,
      date: new Date().toISOString().split('T')[0]
    };

    setContent(prevContent => 
      prevContent.map(item => {
        if (item.id === contentId) {
          const newComments = [newComment, ...item.comments];
          const totalRatings = item.totalRatings + 1;
          const sumRatings = (item.averageRating * item.totalRatings) + rating;
          const newAverageRating = sumRatings / totalRatings;

          return {
            ...item,
            comments: newComments,
            totalRatings,
            averageRating: Math.round(newAverageRating * 10) / 10
          };
        }
        return item;
      })
    );
  };

  const handleLogin = (name: string, phone: string) => {
    setUser({
      id: Date.now().toString(),
      name,
      phone,
      isAuthenticated: true
    });
  };

  const handleAuthClick = () => {
    if (user?.isAuthenticated) {
      setUser(null);
    } else {
      setIsAuthModalOpen(true);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header
        user={user}
        onAuthClick={handleAuthClick}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />
      
      <CategorySelector
        categories={categories}
        selectedCategory={selectedCategory}
        onCategorySelect={setSelectedCategory}
        selectedSubcategory={selectedSubcategory}
        onSubcategorySelect={setSelectedSubcategory}
      />
      
      <main className="container mx-auto px-4 py-8">
        {filteredContent.length === 0 ? (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">🎬</div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">No content found</h2>
            <p className="text-gray-600">Try adjusting your search or filter criteria</p>
          </div>
        ) : (
          <>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">
                {categories.find(cat => cat.id === selectedCategory)?.name}
                {selectedSubcategory && ` - ${selectedSubcategory}`}
              </h2>
              <span className="text-gray-600">
                {filteredContent.length} result{filteredContent.length !== 1 ? 's' : ''}
              </span>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredContent.map((item) => (
                <ContentCard
                  key={item.id}
                  content={item}
                  onRate={handleRateContent}
                />
              ))}
            </div>
          </>
        )}
      </main>
      
      <RatingModal
        content={selectedContent}
        isOpen={isRatingModalOpen}
        onClose={() => setIsRatingModalOpen(false)}
        onSubmitRating={handleSubmitRating}
        user={user}
      />
      
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        onLogin={handleLogin}
      />
    </div>
  );
}

export default App;