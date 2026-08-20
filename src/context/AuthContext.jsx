import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('athletic_hub_auth');
    return saved ? JSON.parse(saved) : { isLoggedIn: true, email: 'alex.runner@athletichub.io', name: 'Alex Runner' };
  });

  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState('login'); // 'login' | 'register' | 'forgot'

  useEffect(() => {
    localStorage.setItem('athletic_hub_auth', JSON.stringify(user));
  }, [user]);

  const login = (email, password) => {
    const newUser = { isLoggedIn: true, email, name: email.split('@')[0] };
    setUser(newUser);
    setIsAuthModalOpen(false);
    return true;
  };

  const register = (name, email, password) => {
    const newUser = { isLoggedIn: true, email, name };
    setUser(newUser);
    setIsAuthModalOpen(false);
    return true;
  };

  const logout = () => {
    setUser({ isLoggedIn: false, email: null, name: '' });
  };

  const openAuthModal = (mode = 'login') => {
    setAuthMode(mode);
    setIsAuthModalOpen(true);
  };

  const closeAuthModal = () => {
    setIsAuthModalOpen(false);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoggedIn: user.isLoggedIn,
        login,
        register,
        logout,
        isAuthModalOpen,
        authMode,
        openAuthModal,
        closeAuthModal
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
