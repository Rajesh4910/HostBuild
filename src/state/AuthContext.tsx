import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';

// ✅ Align with your existing app roles
export type UserRole = 'HOST' | 'RIDER';

type UserProfile = {
  id: string;
  firstName?: string;
  lastName?: string;
  phone?: string;
  email?: string;
  linkedIn?: string;
  address?: string;
  paymentDetails?: string;
  // Bank details
  bankName?: string;
  accountHolder?: string;
  iban?: string;
  bic?: string;
};

type AuthState = {
  isReady: boolean;
  user: null | UserProfile;
  role: UserRole | null;
  setRole: (role: UserRole) => Promise<void>;
  signOut: () => Promise<void>;
  updateProfile: (patch: Partial<UserProfile>) => Promise<void>;
};

const AuthContext = createContext<AuthState | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [isReady, setIsReady] = useState(false);
  const [user, setUser] = useState<AuthState['user']>(null);
  const [role, setRoleState] = useState<UserRole | null>(null);

  useEffect(() => {
    // Later: restore auth + role from storage/Firebase.
    // For now, we just mark the app as ready.
    const t = setTimeout(() => setIsReady(true), 150);
    return () => clearTimeout(t);
  }, []);

  const setRole = async (newRole: UserRole) => {
    setRoleState(newRole);
    if (!user) {
      const id = `local_${Date.now()}`;
      setUser({ id });
    }
  };

  const updateProfile = async (patch: Partial<UserProfile>) => {
    setUser(prev => {
      if (!prev) return prev;
      return { ...prev, ...patch };
    });
  };

  const signOut = async () => {
    setUser(null);
    setRoleState(null);
  };

  const value = useMemo(
    () => ({ isReady, user, role, setRole, signOut, updateProfile }),
    [isReady, user, role]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
