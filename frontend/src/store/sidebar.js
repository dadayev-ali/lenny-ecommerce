import { create } from 'zustand';

const useSidebarStore = create((set) => ({
  isSidebarOpen: false,
  setIsSidebarOpen: (isActive) =>
    set(() => {
      return { isSidebarOpen: isActive };
    }),
}));

export default useSidebarStore;
