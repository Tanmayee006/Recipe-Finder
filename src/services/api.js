const BASE_URL = 'https://www.themealdb.com/api/json/v1/1';

export const recipeAPI = {
  // Search by ingredient
  searchByIngredient: async (ingredient) => {
    const response = await fetch(`${BASE_URL}/filter.php?i=${ingredient}`);
    const data = await response.json();
    return data.meals;
  },

  // Search by name
  searchByName: async (name) => {
    const response = await fetch(`${BASE_URL}/search.php?s=${name}`);
    const data = await response.json();
    return data.meals;
  },

  // Get recipe details by ID
  getRecipeById: async (id) => {
    const response = await fetch(`${BASE_URL}/lookup.php?i=${id}`);
    const data = await response.json();
    return data.meals ? data.meals[0] : null;
  },

  // Filter by category
  filterByCategory: async (category) => {
    const response = await fetch(`${BASE_URL}/filter.php?c=${category}`);
    const data = await response.json();
    return data.meals;
  },

  // Get all categories
  getCategories: async () => {
    const response = await fetch(`${BASE_URL}/categories.php`);
    const data = await response.json();
    return data.categories;
  },

  // Get random recipe
  getRandomRecipe: async () => {
    const response = await fetch(`${BASE_URL}/random.php`);
    const data = await response.json();
    return data.meals[0];
  }
};