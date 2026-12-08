/*
 * CPRG 306 - CoreSupply Online Store
 * Team: Xzander Perez, Adeeb Farzi, Lin Shi
 * Date: December 7, 2026
 * This file creates the shared Supabase browser client.
 * It reads the public project URL and publishable key from Vite environment variables.
 * It passes those values to the Supabase client constructor.
 * It does not include an administrator secret or service role key.
 * It exports the client for authentication and database requests.
 */

import { createClient } from "@supabase/supabase-js";

// Read public connection values from the local Vite environment.
const url = import.meta.env.VITE_SUPABASE_URL;
const key = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(url, key);
