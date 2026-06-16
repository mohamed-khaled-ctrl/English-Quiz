import { createContext, useContext, useState, useEffect } from 'react';
import storage from '../services/storage';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => storage.getCurrentUser());
  const [isAuthenticated, setIsAuthenticated] = useState(() => storage.isAuthenticated());

  useEffect(() => {
    if (user) {
      storage.setCurrentUser(user);
      storage.setAuthenticated(true);
    }
  }, [user]);

  const register = (userData) => {
    const errors = [];

    if (storage.findUser(userData.username)) {
      errors.push('Username already exists.');
    }
    if (storage.findUserByEmail(userData.email)) {
      errors.push('Email already registered.');
    }
    if (userData.password !== userData.confirmPassword) {
      errors.push('Passwords do not match.');
    }
    if (userData.password.length < 6) {
      errors.push('Password must be at least 6 characters.');
    }
    if (!userData.username || !userData.email || !userData.password) {
      errors.push('All fields are required.');
    }

    if (errors.length > 0) return { success: false, errors };

    const newUser = {
      username: userData.username,
      email: userData.email,
      password: userData.password,
      createdAt: new Date().toISOString(),
    };

    storage.registerUser(newUser);
    return { success: true };
  };

  const login = (username, password) => {
    const foundUser = storage.findUser(username);

    if (!foundUser) {
      return { success: false, error: 'Username not found.' };
    }
    if (foundUser.password !== password) {
      return { success: false, error: 'Incorrect password.' };
    }

    setUser({ username: foundUser.username, email: foundUser.email });
    setIsAuthenticated(true);
    return { success: true };
  };

  const logout = () => {
    storage.logout();
    setUser(null);
    setIsAuthenticated(false);
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, register, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
}
