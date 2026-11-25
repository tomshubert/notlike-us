// notlike.us website worker.
// - Serves the static site (public/) for every web request.
// - Once a day, pings the app's Supabase database so the free plan doesn't pause it for inactivity.
const SUPABASE_URL = "https://oboddnwpivhhofwbasco.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_e3RqSBl4z1DMHo0tP3RHmw_6xdmHbW2"; // public key, same one the app ships with

export default {
  fetch(request, env) {
    return env.ASSETS.fetch(request);
  },
  async scheduled(_event, _env, ctx) {
    ctx.waitUntil(
      fetch(`${SUPABASE_URL}/rest/v1/profiles?select=id&limit=1`, {
        headers: { apikey: SUPABASE_PUBLISHABLE_KEY },
      }).then((r) => console.log(`Supabase keep-awake ping: ${r.status}`)),
    );
  },
};
