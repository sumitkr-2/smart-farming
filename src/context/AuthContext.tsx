import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { auth, onAuthStateChanged, signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut, sendPasswordResetEmail, sendEmailVerification } from '../config/firebase';
import { databaseServices, encodeEmail } from '../services/firebase';

interface AuthContextType {
  user: any;
  userType: string | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string, fullName: string, userType: string) => Promise<void>;
  logout: () => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<any>(null);
  const [userType, setUserType] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        setUser(firebaseUser);
        try {
          const userData = await databaseServices.getUserByEmail(firebaseUser.email || '');
          if (userData) {
            setUserType(userData.userType);
          }
        } catch (error) {
          console.error('Error fetching user type:', error);
        }
      } else {
        setUser(null);
        setUserType(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const login = async (email: string, password: string) => {
    await signInWithEmailAndPassword(auth, email, password);
    const userData = await databaseServices.getUserByEmail(email);
    if (userData) {
      setUserType(userData.userType);
    }
  };

  const register = async (email: string, password: string, fullName: string, userType: string) => {
    const result = await createUserWithEmailAndPassword(auth, email, password);

    // Save user to database
    await databaseServices.saveUser(email, {
      fullName,
      email,
      userType,
      enable: 1,
    });

    // Send email verification
    await sendEmailVerification(result.user);
  };

  const logout = async () => {
    setUserType(null);
    return signOut(auth);
  };

  const resetPassword = async (email: string) => {
    return sendPasswordResetEmail(auth, email);
  };

  const value: AuthContextType = {
    user,
    userType,
    loading,
    login,
    register,
    logout,
    resetPassword,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

