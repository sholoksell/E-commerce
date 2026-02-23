import { create } from 'zustand';
import { cartService } from '../services/cartService';

export const useCartStore = create((set, get) => ({
  cart: null,
  loading: false,
  error: null,

  fetchCart: async () => {
    set({ loading: true, error: null });
    try {
      const cart = await cartService.get();
      set({ cart, loading: false });
    } catch (error) {
      set({ error: error.message, loading: false });
    }
  },

  addToCart: async (productId, quantity = 1, variantId = null) => {
    set({ loading: true, error: null });
    try {
      const data = await cartService.add(productId, quantity, variantId);
      set({ cart: data.cart, loading: false });
      return { success: true };
    } catch (error) {
      set({ error: error.message, loading: false });
      return { success: false, message: error.response?.data?.message || error.message };
    }
  },

  updateCartItem: async (itemId, quantity) => {
    set({ loading: true, error: null });
    try {
      const data = await cartService.update(itemId, quantity);
      set({ cart: data.cart, loading: false });
    } catch (error) {
      set({ error: error.message, loading: false });
    }
  },

  removeFromCart: async (itemId) => {
    set({ loading: true, error: null });
    try {
      const data = await cartService.remove(itemId);
      set({ cart: data.cart, loading: false });
    } catch (error) {
      set({ error: error.message, loading: false });
    }
  },

  clearCart: async () => {
    set({ loading: true, error: null });
    try {
      await cartService.clear();
      set({ cart: { items: [], subtotal: 0, total: 0 }, loading: false });
    } catch (error) {
      set({ error: error.message, loading: false });
    }
  },

  applyCoupon: async (couponCode) => {
    set({ loading: true, error: null });
    try {
      const data = await cartService.applyCoupon(couponCode);
      set({ cart: data.cart, loading: false });
      return { success: true, discount: data.discount };
    } catch (error) {
      set({ error: error.message, loading: false });
      return { success: false, message: error.response?.data?.message || error.message };
    }
  },

  getCartItemCount: () => {
    const { cart } = get();
    return cart?.items?.reduce((sum, item) => sum + item.quantity, 0) || 0;
  },
}));
