import 'react-native-url-polyfill/auto';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient, SupabaseClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY;

// Verificar si las credenciales están configuradas
const isConfigured = supabaseUrl && 
  supabaseAnonKey && 
  supabaseUrl !== 'https://tu-proyecto.supabase.co' && 
  supabaseAnonKey !== 'tu-anon-key-aqui';

let supabase: SupabaseClient;

if (isConfigured) {
  // Conexión real a Supabase
  supabase = createClient(supabaseUrl!, supabaseAnonKey!, {
    auth: {
      storage: AsyncStorage,
      autoRefreshToken: true,
      persistSession: true,
      detectSessionInUrl: false,
    },
  });
} else {
  // Mock para desarrollo sin credenciales
  console.warn('⚠️ Supabase no configurado. Usando modo simulado.');
  
  const mockAuth = {
    getSession: async () => ({ data: { session: null } }),
    onAuthStateChange: (callback: any) => {
      // Simular cambios de estado si es necesario
      return { data: { subscription: { unsubscribe: () => {} } } };
    },
    signUp: async () => {
      console.log('Mock: signUp');
      return { data: { user: null, session: null }, error: null };
    },
    signInWithPassword: async () => {
      console.log('Mock: signIn');
      return { data: { user: null, session: null }, error: null };
    },
    signOut: async () => {
      console.log('Mock: signOut');
      return { error: null };
    },
  };

  supabase = { auth: mockAuth } as any;
}

export { supabase };

// Funciones helper
export async function signUp(email: string, password: string, name: string) {
  if (!isConfigured) {
    console.log('Registro simulado:', email, name);
    return { data: { user: null, session: null }, error: null };
  }
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: { data: { name } },
  });
  return { data, error };
}

export async function signIn(email: string, password: string) {
  if (!isConfigured) {
    console.log('Login simulado:', email);
    return { data: { user: null, session: null }, error: null };
  }
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });
  return { data, error };
}

export async function signOut() {
  if (!isConfigured) {
    console.log('Logout simulado');
    return { error: null };
  }
  const { error } = await supabase.auth.signOut();
  return { error };
}

export function isSupabaseConfigured() {
  return isConfigured;
}
