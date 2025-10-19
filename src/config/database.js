const { createClient } = require('@supabase/supabase-js');

// supabase client initialize karo
const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_ANON_KEY
);

module.exports = supabase;
