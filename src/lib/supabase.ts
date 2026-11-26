import { createClient } from '@supabase/supabase-js';
import type { Database } from './database.types';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL?.trim();
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY?.trim();

let client: ReturnType<typeof createClient<Database>> | null = null;
let configurationError: string | null = null;

if (!supabaseUrl || !supabaseAnonKey) {
  configurationError = 'Supabase is not configured. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to .env.local.';
} else {
  try {
    const parsedUrl = new URL(supabaseUrl);
    if (parsedUrl.protocol !== 'https:' && parsedUrl.hostname !== 'localhost') {
      throw new Error('The Supabase URL must use HTTPS.');
    }
    client = createClient<Database>(supabaseUrl, supabaseAnonKey);
  } catch (error) {
    configurationError =
      error instanceof Error ? error.message : 'The Supabase configuration is invalid.';
  }
}

export const supabase = client;
export const supabaseConfigurationError = configurationError;
