import { create } from 'zustand';

type AuthState = {
  token: string | null;
  username: string | null;
  isAuthenticated: boolean;
  login: (token: string, username: string) => void;
  logout: () => void;
};

const storedToken = localStorage.getItem('token');
const storedUsername = localStorage.getItem('username');

export const useAuthStore = create<AuthState>((set) => ({
  token: storedToken,
  username: storedUsername,
  isAuthenticated: Boolean(storedToken),
  login: (token, username) => {
    localStorage.setItem('token', token);
    localStorage.setItem('username', username);
    set({ token, username, isAuthenticated: true });
  },
  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('username');
    set({ token: null, username: null, isAuthenticated: false });
  }
}));
