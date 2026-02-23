import { Stack } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { SignupProvider } from '../context/SignupContext';
import { UserProvider, useUser } from '../context/UserContext';
import { authStorage } from '../services/authStorage';

function RootNavigator() {
  const { user, setUser } = useUser();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const initAuth = async () => {
      try {
        const token = await authStorage.getToken();
        setUser(token ? { token } : null);
      } catch {
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    initAuth();
  }, []);

  if (loading) return null;

  return <Stack screenOptions={{ headerShown: false }} />;
}

export default function RootLayout() {
  return (
    <UserProvider>
      <SignupProvider>
        <RootNavigator />
      </SignupProvider>
    </UserProvider>
  );
}
