import api from '../lib/axios';

export const categoryService = {
  getAll: async (params) => {
    try {
      const response = await api.get('/categories', { params });
      return response.data;
    } catch (error) {
      console.error('Error fetching categories:', error);
      throw error;
    }
  },

  getFeaturedCategories: async () => {
    try {
      const response = await api.get('/categories/public/featured');
      return response.data;
    } catch (error) {
      console.error('Error fetching featured categories:', error);
      throw error;
    }
  },

  getBySlug: async (slug) => {
    try {
      const response = await api.get(`/categories/${slug}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching category by slug:', error);
      throw error;
    }
  },
};
