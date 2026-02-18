import { createClient } from '@supabase/supabase-js';
/// <reference types="vite/client" />
// Replace with your actual values from Supabase Settings
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://vpewjmkebkpaidjngovh.supabase.co';
const supabaseKey = import.meta.env.VITE_SUPABASE_KEY || 'sb_publishable_3LhIdoC5xD9PiCptvMUqCw_jOp-H_W2';

export const supabase = createClient(supabaseUrl, supabaseKey);
