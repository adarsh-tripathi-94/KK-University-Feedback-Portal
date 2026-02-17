import { createClient } from '@supabase/supabase-js';
/// <reference types="vite/client" />
// Replace with your actual values from Supabase Settings
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://zloprtlziskdhzwmbyki.supabase.co';
const supabaseKey = import.meta.env.VITE_SUPABASE_KEY || 'sb_publishable_5qhHhJCJf3UMSjlAuclrqQ_umiyqmQW';

export const supabase = createClient(supabaseUrl, supabaseKey);