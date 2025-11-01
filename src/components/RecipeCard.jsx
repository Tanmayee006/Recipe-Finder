import React from 'react';

const RecipeCard = ({ recipe, onClick }) => {
  return (
    <div
      onClick={() => onClick(recipe)}
      className="bg-white rounded-lg shadow-md overflow-hidden cursor-pointer transform transition-transform hover:scale-105 hover:shadow-xl"
    >
      <div className="relative h-48 overflow-hidden">
        <img
          src={recipe.strMealThumb}
          alt={recipe.strMeal}
          className="w-full h-full object-cover"
        />
      </div>
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-800 line-clamp-2">
          {recipe.strMeal}
        </h3>
        {recipe.strCategory && (
          <span className="inline-block mt-2 px-3 py-1 bg-orange-100 text-orange-600 text-sm rounded-full">
            {recipe.strCategory}
          </span>
        )}
      </div>
    </div>
  );
};

export default RecipeCard;