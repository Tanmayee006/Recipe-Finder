import { useState, useEffect } from 'react';
import { recipeAPI } from '../services/api';

export const useRecipes = () => {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const data = await recipeAPI.getCategories();
      setCategories(data);
    } catch (err) {
      console.error('Error fetching categories:', err);
    }
  };

  const searchByIngredient = async (ingredient) => {
    setLoading(true);
    setError(null);
    try {
      const data = await recipeAPI.searchByIngredient(ingredient);
      setRecipes(data || []);
    } catch (err) {
      setError('Failed to fetch recipes');
      setRecipes([]);
    } finally {
      setLoading(false);
    }
  };

  const searchByName = async (name) => {
    setLoading(true);
    setError(null);
    try {
      const data = await recipeAPI.searchByName(name);
      setRecipes(data || []);
    } catch (err) {
      setError('Failed to fetch recipes');
      setRecipes([]);
    } finally {
      setLoading(false);
    }
  };

  const filterByCategory = async (category) => {
    setLoading(true);
    setError(null);
    try {
      const data = await recipeAPI.filterByCategory(category);
      setRecipes(data || []);
    } catch (err) {
      setError('Failed to fetch recipes');
      setRecipes([]);
    } finally {
      setLoading(false);
    }
  };

  return {
    recipes,
    loading,
    error,
    categories,
    searchByIngredient,
    searchByName,
    filterByCategory
  };
};