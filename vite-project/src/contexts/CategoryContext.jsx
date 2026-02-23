import React, { createContext, useContext, useState, useEffect } from 'react';
import { categoryService } from '@/services/categoryService';

const CategoryContext = createContext();

export const useCategories = () => {
  const context = useContext(CategoryContext);
  if (!context) {
    throw new Error('useCategories must be used within CategoryProvider');
  }
  return context;
};

export const CategoryProvider = ({ children }) => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [lastFetch, setLastFetch] = useState(0);
  
  // Cache for 5 minutes
  const CACHE_DURATION = 5 * 60 * 1000;

  const fetchCategories = async (force = false) => {
    const now = Date.now();
    
    // Return cached data if still valid and not forcing refresh
    if (!force && categories.length > 0 && (now - lastFetch) < CACHE_DURATION) {
      return categories;
    }

    try {
      setLoading(true);
      setError(null);
      const data = await categoryService.getFeaturedCategories();
      setCategories(data);
      setLastFetch(now);
      return data;
    } catch (err) {
      console.error('Error fetching categories:', err);
      setError(err);
      return [];
    } finally {
      setLoading(false);
    }
  };

  // Fetch categories on mount
  useEffect(() => {
    fetchCategories();
  }, []);

  const value = {
    categories,
    loading,
    error,
    refetch: () => fetchCategories(true),
    getCategoryBySlug: (slug) => {
      // Search in all categories and subcategories
      for (const cat of categories) {
        if (cat.slug === slug) return cat;
        if (cat.subcategories) {
          const found = cat.subcategories.find(sub => sub.slug === slug);
          if (found) return found;
        }
      }
      return null;
    }
  };

  return (
    <CategoryContext.Provider value={value}>
      {children}
    </CategoryContext.Provider>
  );
};
