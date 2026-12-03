
// ==========================================
// FANTASY ELECTION KENYA 2027
// SUPABASE AUTHENTICATION CONNECTION
// ==========================================

// 1. Your Supabase project URL
const SUPABASE_URL = "https://axmsplqokmlmhppxlccg.supabase.co/rest/v1/";

// 2. Your Supabase publishable key
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_rE2dG11qMaepZySvTlJp5A_24cZiEiz";

// 3. Connect to Supabase
const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY
);

// Make the connection available to our other website files
window.supabaseClient = supabaseClient;

console.log("Fantasy Election Kenya: Supabase connection initialized.");
