import { createClient } from "@supabase/supabase-js";

const APP_URL = "https://techwide-hub.vercel.app";
const REDIRECT_URI = `${APP_URL}/api/tiktok/callback`;

export default async function handler(req, res) {
  const { code, state, error, error_description } = req.query;

  if (error) {
    console.error("TikTok OAuth error:", error, error_description);
    return res.redirect(`${APP_URL}/?vidsync=error&reason=${encodeURIComponent(error)}`);
  }

  if (!code || !state) {
    return res.redirect(`${APP_URL}/?vidsync=error&reason=missing_params`);
  }

  // Decode state to recover user_id and code_verifier
  let stateData;
  try {
    stateData = JSON.parse(Buffer.from(state, "base64url").toString("utf8"));
  } catch {
    return res.redirect(`${APP_URL}/?vidsync=error&reason=invalid_state`);
  }

  const { user_id, code_verifier } = stateData;
  if (!user_id || !code_verifier) {
    return res.redirect(`${APP_URL}/?vidsync=error&reason=invalid_state`);
  }

  // Reject stale state (older than 10 minutes)
  if (Date.now() - (stateData.ts || 0) > 10 * 60 * 1000) {
    return res.redirect(`${APP_URL}/?vidsync=error&reason=state_expired`);
  }

  // Exchange authorization code for access + refresh tokens
  let tokenData;
  try {
    const tokenRes = await fetch("https://open.tiktokapis.com/v2/oauth/token/", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        client_key: process.env.TIKTOK_CLIENT_KEY,
        client_secret: process.env.TIKTOK_CLIENT_SECRET,
        code,
        grant_type: "authorization_code",
        redirect_uri: REDIRECT_URI,
        code_verifier,
      }).toString(),
    });
    tokenData = await tokenRes.json();
  } catch (fetchErr) {
    console.error("Token exchange fetch failed:", fetchErr);
    return res.redirect(`${APP_URL}/?vidsync=error&reason=token_fetch_failed`);
  }

  if (tokenData.error) {
    console.error("Token exchange error:", tokenData.error, tokenData.error_description);
    return res.redirect(
      `${APP_URL}/?vidsync=error&reason=${encodeURIComponent(tokenData.error)}`
    );
  }

  // Store tokens in Supabase using service role (bypasses RLS)
  const supabase = createClient(
    process.env.SUPABASE_URL,
    process.env.SUPABASE_SERVICE_ROLE_KEY
  );

  const expiresAt = tokenData.expires_in
    ? new Date(Date.now() + tokenData.expires_in * 1000).toISOString()
    : null;

  const { error: dbError } = await supabase
    .from("tiktok_tokens")
    .upsert(
      {
        user_id,
        tiktok_user_id: tokenData.open_id,
        access_token: tokenData.access_token,
        refresh_token: tokenData.refresh_token || null,
        scope: tokenData.scope || null,
        expires_at: expiresAt,
        updated_at: new Date().toISOString(),
      },
      { onConflict: "user_id" }
    );

  if (dbError) {
    console.error("Supabase upsert error:", dbError);
    return res.redirect(`${APP_URL}/?vidsync=error&reason=db_error`);
  }

  return res.redirect(`${APP_URL}/?vidsync=connected`);
}
