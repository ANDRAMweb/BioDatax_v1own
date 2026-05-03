import { supabase } from '@/lib/supabase';
import { Session } from '@supabase/supabase-js';
import { Stack } from 'expo-router';
import { useEffect, useState } from 'react';

interface AuthSessionData {
  session: Session | null;
}

interface AuthStateChangeCallback {
  (event: string, session: Session | null): void;
}

export default function RootLayout() {
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }: { data: AuthSessionData }) => {
      setSession(session);
      setLoading(false);
    });

    const handleAuthStateChange: AuthStateChangeCallback = (_event, session) => {
      setSession(session);
    };

    supabase.auth.onAuthStateChange(handleAuthStateChange);
  }, []);

  if (loading) return null;

  return (
    <Stack
      screenOptions={{
        headerShown: false,
      }}
    />
  );
}
