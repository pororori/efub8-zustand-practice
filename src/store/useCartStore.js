import { create } from 'zustand'

const useCartStore = create((set) => ({
  cartItems: [],
  addItem: (product) =>
    set((state) => ({
      cartItems: [...state.cartItems, product],
    })),
  removeItem: (id) =>
    set((state) => ({
      cartItems: state.cartItems.filter((item) => item.id !== id),
    })),
}))

export default useCartStore