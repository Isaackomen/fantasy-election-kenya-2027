
const SUPABASE_URL = "https://axmsplqokmlmhppxlccg.supabase.co";

const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_rE2dG11qMaepZySvTlJp5A_24cZiEiz";

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY
);

window.supabaseClient = supabaseClient;

console.log("Fantasy Election Kenya 2027: Supabase connected.");
