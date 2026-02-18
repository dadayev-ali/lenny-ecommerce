import { create } from 'zustand';

const useFilterStore = create((set) => ({
  isFilterActive: true,
  setIsFilterActive: (isActive) =>
    set(() => {
      return { isFilterActive: isActive };
    }),
}));

export default useFilterStore;
