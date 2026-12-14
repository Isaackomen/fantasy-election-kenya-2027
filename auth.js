
const SUPABASE_URL = "https://axmsplqokmlmhppxlccg.supabase.co";

const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_rE2dG11qMaepZySvTlJp5A_24cZiEiz";

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY
);

window.supabaseClient = supabaseClient;

console.log("Fantasy Election Kenya 2027: Supabase connected.");

// ==========================================
// TEMPORARY ADMIN AUTHORIZATION TEST
// ==========================================

async function testAdminAuthorization() {

    // Check currently authenticated user
    const { data: userData, error: userError } =
        await supabaseClient.auth.getUser();

    if (userError || !userData.user) {
        console.error("Not logged in:", userError);
        return;
    }

    console.log("Authenticated user:", userData.user.id);

    // Check whether user is an active administrator
    const { data: activeAdmin, error: activeError } =
        await supabaseClient.rpc("is_active_admin");

    // Check whether user is a super administrator
    const { data: superAdmin, error: superError } =
        await supabaseClient.rpc("is_super_admin");

    console.log("Active admin:", activeAdmin, activeError);
    console.log("Super admin:", superAdmin, superError);
}

// Make test available in browser console
window.testAdminAuthorization = testAdminAuthorization;

