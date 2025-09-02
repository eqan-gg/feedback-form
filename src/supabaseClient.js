import { createClient } from '@supabase/supabase-js'

const supabaseUrl = "https://kyekluykqkxttzmfpisb.supabase.co"
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imt5ZWtsdXlrcWt4dHR6bWZwaXNiIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTY4NDQzNjYsImV4cCI6MjA3MjQyMDM2Nn0.xnaQKG6iiWxrHoIeubZhdFnZpYh0MvuBSf-OOiX5eCM"
export const supabase = createClient(supabaseUrl, supabaseKey)
