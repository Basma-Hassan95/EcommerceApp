import React, { createContext, useState, useContext, useEffect } from 'react';
import { login as loginAPI, signup as signupAPI, logout as logoutAPI, getStoredUser } from '../services/api';

// ─── Context Create ────────────────────────────────────────────────────────
const AuthContext = createContext();

// ─── Provider ─────────────────────────────────────────────────────────────
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true); // app start pe check karo

  // App start hone pe stored user check karo (auto-login)
  useEffect(() => {
    const loadStoredUser = async () => {
      try {
        const storedUser = await getStoredUser();
        if (storedUser) {
          setUser(storedUser);
        }
      } catch (error) {
        console.log('Stored user load error:', error);
      } finally {
        setIsLoading(false);
      }
    };
    loadStoredUser();
  }, []);

  // ── Login ────────────────────────────────────────────────────────────────
  const login = async (email, password) => {
    try {
      setIsLoading(true);
      const data = await loginAPI(email, password);
      setUser(data.user);
      return { success: true, data };
    } catch (error) {
      return { success: false, message: error.message };
    } finally {
      setIsLoading(false);
    }
  };

  // ── Signup ───────────────────────────────────────────────────────────────
  const signup = async (name, email, password) => {
    try {
      setIsLoading(true);
      const data = await signupAPI(name, email, password);
      setUser(data.user);
      return { success: true, data };
    } catch (error) {
      return { success: false, message: error.message };
    } finally {
      setIsLoading(false);
    }
  };

  // ── Logout ───────────────────────────────────────────────────────────────
  const logout = async () => {
    try {
      await logoutAPI();
      setUser(null);
    } catch (error) {
      console.log('Logout error:', error);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        isAuthenticated: !!user,
        login,
        signup,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

// ─── Custom Hook ──────────────────────────────────────────────────────────
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};