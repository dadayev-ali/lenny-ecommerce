import { create } from 'zustand';

const useProductFlow = create((set) => ({
  productFlow: 'Grid',
  setProductFlow: (isBurger) =>
    set(() => {
      return { productFlow: isBurger };
    }),
}));

export default useProductFlow;
