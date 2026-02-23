import api from '../lib/axios';

export const productService = {
  getAll: async (params) => {
    try {
      const response = await api.get('/products', { params });
      return response.data;
    } catch (error) {
      console.error('Error fetching products:', error);
      throw error;
    }
  },

  getByCategory: async (categorySlug, limit = 12) => {
    try {
      const response = await api.get('/products', { 
        params: { category: categorySlug, limit } 
      });
      return response.data;
    } catch (error) {
      console.error('Error fetching products by category:', error);
      throw error;
    }
  },

  getBySlug: async (slug) => {
    try {
      const response = await api.get(`/products/${slug}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching product by slug:', error);
      throw error;
    }
  },

  getFeatured: async () => {
    try {
      const response = await api.get('/products', { params: { featured: 'true', limit: 12 } });
      return response.data;
    } catch (error) {
      console.error('Error fetching featured products:', error);
      throw error;
    }
  },

  getDeals: async () => {
    try {
      const response = await api.get('/products', { params: { deal: 'true', limit: 12 } });
      return response.data;
    } catch (error) {
      console.error('Error fetching deals:', error);
      throw error;
    }
  },

  getNewArrivals: async () => {
    try {
      const response = await api.get('/products', { params: { newArrival: 'true', limit: 8 } });
      return response.data;
    } catch (error) {
      console.error('Error fetching new arrivals:', error);
      throw error;
    }
  },

  getBestSellers: async () => {
    try {
      const response = await api.get('/products', { params: { bestSeller: 'true' } });
      return response.data;
    } catch (error) {
      console.error('Error fetching best sellers:', error);
      throw error;
    }
  },
};
