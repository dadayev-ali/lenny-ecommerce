import { create } from 'zustand';

const useRegisterModalActive = create((set) => ({
  isRegisterModalActive: false,
  setRegisterModalActive: (isActive) =>
    set(() => {
      return {
        isRegisterModalActive: isActive,
      };
    }),
}));

export default useRegisterModalActive;
