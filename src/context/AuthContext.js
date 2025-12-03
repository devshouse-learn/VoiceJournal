import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth debe usarse dentro de AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isGuest, setIsGuest] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Verificar si hay una sesión guardada
    const savedUser = localStorage.getItem('voicejournal_user');
    const savedGuest = localStorage.getItem('voicejournal_guest');
    
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    } else if (savedGuest) {
      setIsGuest(true);
      setUser({ name: 'Invitado', email: 'guest@voicejournal.app' });
    }
    setLoading(false);
  }, []);

  const login = (email, password) => {
    // Simulación de login (en producción, hacer petición a API)
    const userData = {
      id: Date.now(),
      email,
      name: email.split('@')[0],
      createdAt: new Date().toISOString()
    };
    
    setUser(userData);
    setIsGuest(false);
    localStorage.setItem('voicejournal_user', JSON.stringify(userData));
    localStorage.removeItem('voicejournal_guest');
    return { success: true };
  };

  const register = (name, email, password) => {
    // Simulación de registro (en producción, hacer petición a API)
    const userData = {
      id: Date.now(),
      email,
      name,
      createdAt: new Date().toISOString()
    };
    
    setUser(userData);
    setIsGuest(false);
    localStorage.setItem('voicejournal_user', JSON.stringify(userData));
    return { success: true };
  };

  const loginAsGuest = () => {
    const guestData = {
      id: 'guest',
      name: 'Invitado',
      email: 'guest@voicejournal.app',
      isGuest: true
    };
    
    setUser(guestData);
    setIsGuest(true);
    localStorage.setItem('voicejournal_guest', 'true');
    localStorage.removeItem('voicejournal_user');
  };

  const logout = () => {
    setUser(null);
    setIsGuest(false);
    localStorage.removeItem('voicejournal_user');
    localStorage.removeItem('voicejournal_guest');
    // Si era invitado, limpiar datos del journal
    if (isGuest) {
      localStorage.removeItem('voicejournal_entries');
    }
  };

  const value = {
    user,
    isGuest,
    loading,
    login,
    register,
    loginAsGuest,
    logout,
    isAuthenticated: !!user
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
