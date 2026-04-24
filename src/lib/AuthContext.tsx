import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import type { Session } from '@supabase/supabase-js';
import { supabase } from './supabase';

export type UserRole = 'student' | 'teacher' | 'admin';

export interface AppUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
}

interface AuthContextType {
  session: Session | null;
  appUser: AppUser | null;
  loading: boolean;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({
  session: null,
  appUser: null,
  loading: true,
  signOut: async () => {},
});

async function fetchProfile(userId: string) {
  const { data } = await supabase
    .from('profiles')
    .select('name, role, avatar_url')
    .eq('id', userId)
    .single();
  return data;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [appUser, setAppUser] = useState<AppUser | null>(null);
  const [loading, setLoading] = useState(true);

  const hydrateUser = async (session: Session | null) => {
    if (!session?.user) {
      setAppUser(null);
      return;
    }
    const profile = await fetchProfile(session.user.id);
    setAppUser({
      id: session.user.id,
      name: profile?.name ?? session.user.email ?? 'Usuário',
      email: session.user.email ?? '',
      role: (profile?.role ?? 'student') as UserRole,
      avatar: profile?.avatar_url,
    });
  };

  useEffect(() => {
    // Sessão inicial (já persistida pelo Supabase no localStorage)
    supabase.auth.getSession().then(async ({ data: { session } }) => {
      setSession(session);
      await hydrateUser(session);
      setLoading(false);
    });

    // Escuta mudanças de estado (login, logout, refresh do token)
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (_event, session) => {
        setSession(session);
        await hydrateUser(session);
        setLoading(false);
      }
    );

    return () => subscription.unsubscribe();
  }, []);

  const signOut = async () => {
    await supabase.auth.signOut();
    setSession(null);
    setAppUser(null);
  };

  return (
    <AuthContext.Provider value={{ session, appUser, loading, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
