import React, { useEffect, useState, createContext, useContext } from 'react';
type User = {
  id: string;
  role: string;
  username: string;
  name?: string;
  email?: string;
  licenseNumber?: string;
  registrationId?: string;
  departmentId?: string;
};
type AuthContextType = {
  currentUser: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (username: string, password: string, role: string, additionalInfo?: any) => Promise<void>;
  signup: (userData: any) => Promise<void>;
  logout: () => void;
  error: string | null;
};
const AuthContext = createContext<AuthContextType | undefined>(undefined);
export const AuthProvider: React.FC<{
  children: React.ReactNode;
}> = ({
  children
}) => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  // Check if user is already logged in from localStorage
  useEffect(() => {
    const storedUser = localStorage.getItem('healthconnect_user');
    if (storedUser) {
      try {
        const parsedUser = JSON.parse(storedUser);
        setCurrentUser(parsedUser);
        setIsAuthenticated(true);
      } catch (e) {
        localStorage.removeItem('healthconnect_user');
      }
    }
  }, []);
  const login = async (username: string, password: string, role: string, additionalInfo: any = {}) => {
    setIsLoading(true);
    setError(null);
    // Simulate API call
    try {
      // In a real app, this would be an API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      // Validate credentials (simplified)
      if (!username || !password) {
        throw new Error('Invalid credentials');
      }
      // Simulate successful login
      const user: User = {
        id: `user-${Date.now()}`,
        username,
        role,
        ...additionalInfo
      };
      // Store in localStorage
      localStorage.setItem('healthconnect_user', JSON.stringify(user));
      setCurrentUser(user);
      setIsAuthenticated(true);
      setIsLoading(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Login failed');
      setIsLoading(false);
    }
  };
  const signup = async (userData: any) => {
    setIsLoading(true);
    setError(null);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      // Validate data
      if (!userData.username || !userData.password || !userData.name) {
        throw new Error('Missing required fields');
      }
      // Simulate successful signup
      const user: User = {
        id: `user-${Date.now()}`,
        username: userData.username,
        role: userData.role,
        name: userData.name,
        email: userData.email
      };
      // Store in localStorage
      localStorage.setItem('healthconnect_user', JSON.stringify(user));
      setCurrentUser(user);
      setIsAuthenticated(true);
      setIsLoading(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Signup failed');
      setIsLoading(false);
    }
  };
  const logout = () => {
    localStorage.removeItem('healthconnect_user');
    setCurrentUser(null);
    setIsAuthenticated(false);
  };
  return <AuthContext.Provider value={{
    currentUser,
    isAuthenticated,
    isLoading,
    login,
    signup,
    logout,
    error
  }}>
      {children}
    </AuthContext.Provider>;
};
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};