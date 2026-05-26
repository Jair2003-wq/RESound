import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://xpeyetuoinzhuofqvlpr.supabase.co";
const supabaseAnonKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InhwZXlldHVvaW56aHVvZnF2bHByIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzk1NDc4MDksImV4cCI6MjA5NTEyMzgwOX0.ArsQZGaPvNhyiFzyK2DuF22FTEzgbf6adTWC6F_yPDM";

export const supabase = createClient(
    supabaseUrl,
    supabaseAnonKey
);