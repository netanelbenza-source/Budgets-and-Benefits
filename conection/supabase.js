import { createClient } from "@supabase/supabase-js";
import env from 'dotenv'
env.config()


const supabaseUrl;
const supabaseKey;

export const supabase = createClient(supabaseUrl, supabaseKey);

