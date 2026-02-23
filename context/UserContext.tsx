import { authStorage } from '@/services/authStorage';
import { getProfile } from '@/services/profileApi';
import React, { createContext, useContext, useEffect, useState } from 'react';

type UserContextType = {
  user: any;
  setUser: (user: any) => void;
  loading: boolean;
};

const UserContext = createContext<UserContextType | null>(null);

export function UserProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  // 🔥 Restore session on app start
  useEffect(() => {
    const restoreUser = async () => {
      try {
        const token = await authStorage.getToken();

        if (!token) {
          setLoading(false);
          return;
        }

        const profile = await getProfile();
        setUser(profile);
      } catch (err) {
        console.error('Session restore failed:', err);
        await authStorage.removeToken();
      } finally {
        setLoading(false);
      }
    };

    restoreUser();
  }, []);

  return (
    <UserContext.Provider value={{ user, setUser, loading }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser must be used inside UserProvider');
  }
  return context;
}
