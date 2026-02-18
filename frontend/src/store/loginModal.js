import { create } from 'zustand';

const useLoginModalStore = create((set) => ({
  isLoginModalActive: false,
  setLoginModalActive: (isActive) =>
    set(() => {
      return { isLoginModalActive: isActive };
    }),
}));

export default useLoginModalStore;
