import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  balance: number;
  createdAt: string;
}

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  signup: (name: string, email: string, phone: string, password: string) => Promise<boolean>;
  logout: () => void;
  updateBalance: (amount: number) => void;
  addBalance: (amount: number) => void;
}

// Mock user database
const mockUsers: { email: string; password: string; user: User }[] = [];

export const useAuth = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,

      login: async (email: string, password: string) => {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 500));
        
        const found = mockUsers.find(u => u.email === email && u.password === password);
        if (found) {
          set({ user: found.user, isAuthenticated: true });
          return true;
        }
        
        // For demo: auto-create user on login
        const newUser: User = {
          id: Math.random().toString(36).substr(2, 9),
          name: email.split('@')[0],
          email,
          phone: '',
          balance: 0,
          createdAt: new Date().toISOString(),
        };
        mockUsers.push({ email, password, user: newUser });
        set({ user: newUser, isAuthenticated: true });
        return true;
      },

      signup: async (name: string, email: string, phone: string, password: string) => {
        await new Promise(resolve => setTimeout(resolve, 500));
        
        if (mockUsers.find(u => u.email === email)) {
          return false; // User already exists
        }

        const newUser: User = {
          id: Math.random().toString(36).substr(2, 9),
          name,
          email,
          phone,
          balance: 0,
          createdAt: new Date().toISOString(),
        };
        
        mockUsers.push({ email, password, user: newUser });
        set({ user: newUser, isAuthenticated: true });
        return true;
      },

      logout: () => {
        set({ user: null, isAuthenticated: false });
      },

      updateBalance: (amount: number) => {
        const user = get().user;
        if (user) {
          set({ user: { ...user, balance: amount } });
        }
      },

      addBalance: (amount: number) => {
        const user = get().user;
        if (user) {
          set({ user: { ...user, balance: user.balance + amount } });
        }
      },
    }),
    {
      name: 'auth-storage',
    }
  )
);
