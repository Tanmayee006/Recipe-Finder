import React, { useState } from 'react';
import Header from './components/Header';
import SearchBar from './components/SearchBar';
import FilterSection from './components/FilterSection';
import RecipeCard from './components/RecipeCard';
import RecipeModal from './components/RecipeModal';
import { useRecipes } from './hooks/useRecipes';

function App() {
  const {
    recipes,
    loading,
    error,
    categories,
    searchByIngredient,
    searchByName,
    filterByCategory
  } = useRecipes();

  const [selectedRecipeId, setSelectedRecipeId] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [searchType, setSearchType] = useState('ingredient');

  const handleSearch = (term, type) => {
    setSelectedCategory(null);
    if (type === 'ingredient') {
      searchByIngredient(term);
    } else {
      searchByName(term);
    }
  };

  const handleCategorySelect = (category) => {
    setSelectedCategory(category);
    if (category) {
      filterByCategory(category);
    }
  };

  const handleRecipeClick = (recipe) => {
    setSelectedRecipeId(recipe.idMeal);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        <SearchBar 
          onSearch={handleSearch}
          onSearchTypeChange={setSearchType}
        />
        
        <FilterSection
          categories={categories}
          onCategorySelect={handleCategorySelect}
          selectedCategory={selectedCategory}
        />

        {loading && (
          <div className="flex justify-center items-center py-20">
            <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-orange-500"></div>
          </div>
        )}

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg">
            {error}
          </div>
        )}

        {!loading && !error && recipes.length === 0 && (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-2xl font-semibold text-gray-700 mb-2">No recipes found</h3>
            <p className="text-gray-500">Try searching for a different ingredient or recipe name</p>
          </div>
        )}

        {!loading && recipes.length > 0 && (
          <>
            <div className="mb-4">
              <p className="text-gray-600">Found {recipes.length} recipes</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {recipes.map((recipe) => (
                <RecipeCard
                  key={recipe.idMeal}
                  recipe={recipe}
                  onClick={handleRecipeClick}
                />
              ))}
            </div>
          </>
        )}
      </main>

      {selectedRecipeId && (
        <RecipeModal
          recipeId={selectedRecipeId}
          onClose={() => setSelectedRecipeId(null)}
        />
      )}
    </div>
  );
}

export default App;