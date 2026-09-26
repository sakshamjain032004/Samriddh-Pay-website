import { createClient } from "@supabase/supabase-js";

// Uses environment variables for Supabase connection.
// IMPORTANT: These must be set in your .env file:
// REACT_APP_SUPABASE_URL=your_supabase_project_url
// REACT_APP_SUPABASE_ANON_KEY=your_supabase_anon_key
const supabaseUrl = process.env.REACT_APP_SUPABASE_URL || "https://placeholder-url.supabase.co";
const supabaseAnonKey = process.env.REACT_APP_SUPABASE_ANON_KEY || "placeholder-key";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
