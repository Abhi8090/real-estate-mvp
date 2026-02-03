import React, { createContext, useContext, useState } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null); 
  const login = (role) => {
    
    const mockUser = {
      id: role === 'admin' ? 'admin1' : role === 'seller' ? 'seller1' : 'buyer1',
      name: role === 'seller' ? 'BuildCorp' : 'John Doe',
      email: 'user@example.com',
      role: role,
    };
    setUser(mockUser);
  };

  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, login, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);