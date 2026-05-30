import { create } from 'zustand'

const useCounterStore = create((set) => ({
  count: 0,
  // TODO: count를 1 증가시키는 increase 함수를 작성하세요
  increase: () => set((state) => ({ count: /* 빈칸 */ })),
  // TODO: count를 1 감소시키는 decrease 함수를 작성하세요
  decrease: () => set((state) => ({ count: /* 빈칸 */ })),
  // TODO: count를 0으로 초기화하는 reset 함수를 작성하세요
  reset: () => set({ /* 빈칸 */ }),
}))

export default useCounterStore