import { createClient } from '@supabase/supabase-js'

const supabaseUrl = "https://ogtqzddcanaioxrxljql.supabase.co";
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im9ndHF6ZGRjYW5haW94cnhsanFsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQ4MjkzMjEsImV4cCI6MjA4MDQwNTMyMX0.ObOILpsunJc8SEXITwD36XZ5OZwmtR2GlY9tPxbGfHw";

export const supabase = createClient(supabaseUrl, supabaseKey, {
  db: { schema: 'public' }
})