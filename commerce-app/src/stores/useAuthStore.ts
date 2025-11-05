import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface User {
  email: string;
  name: string;
  objectId: string;
}

interface UseAuthStroe {
  user: User;
  setUser: (user: User) => void;
}

const useAuthStore = create<UseAuthStroe>()(
  persist(
    (set) => ({
      user: {
        email: '',
        name: '',
        objectId: '',
      },
      setUser: (user) => set({ user: user }),
    }),
    {
      name: 'user-store',
      // partialize berfungsi untuk memilah data mana yg disimpan ke browser storage
      partialize: (state) => ({
        user: { email: '', name: '', objectId: state?.user?.objectId },
      }),
    }
  )
);

export default useAuthStore;
