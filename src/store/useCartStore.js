import { create } from 'zustand'

const useCartStore = create((set) => ({
  cartItems: [],
  // TODO: product를 cartItems에 추가하는 addItem 함수를 작성하세요
  addItem: (product) =>
    set((state) => ({
      cartItems: /* 빈칸 */,
    })),
  // TODO: id가 일치하는 상품을 cartItems에서 제거하는 removeItem 함수를 작성하세요
  removeItem: (id) =>
    set((state) => ({
      cartItems: /* 빈칸 */,
    })),
}))

export default useCartStore