import { createClient } from "@supabase/supabase-js";

const TIKTOK_VIDEO_LIST_URL = "https://open.tiktokapis.com/v2/video/list/";
const VIDEO_FIELDS = "id,title,cover_image_url,share_url,create_time,duration";

async function refreshAccessToken(supabase, tokenRow) {
  if (!tokenRow.refresh_token) return null;

  const res = await fetch("https://open.tiktokapis.com/v2/oauth/token/", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      client_key: process.env.TIKTOK_CLIENT_KEY,
      client_secret: process.env.TIKTOK_CLIENT_SECRET,
      grant_type: "refresh_token",
      refresh_token: tokenRow.refresh_token,
    }).toString(),
  });

  const data = await res.json();
  if (data.error || !data.access_token) return null;

  const expiresAt = data.expires_in
    ? new Date(Date.now() + data.expires_in * 1000).toISOString()
    : null;

  await supabase
    .from("tiktok_tokens")
    .update({
      access_token: data.access_token,
      refresh_token: data.refresh_token || tokenRow.refresh_token,
      expires_at: expiresAt,
      updated_at: new Date().toISOString(),
    })
    .eq("user_id", tokenRow.user_id);

  return data.access_token;
}

export default async function handler(req, res) {
  const { user_id } = req.query;
  if (!user_id) {
    return res.status(400).json({ error: "user_id query parameter is required" });
  }

  const supabase = createClient(
    process.env.SUPABASE_URL,
    process.env.SUPABASE_SERVICE_ROLE_KEY
  );

  const { data: tokenRow, error: dbError } = await supabase
    .from("tiktok_tokens")
    .select("*")
    .eq("user_id", user_id)
    .maybeSingle();

  if (dbError) {
    return res.status(500).json({ error: "Database error" });
  }

  if (!tokenRow) {
    return res.status(404).json({ error: "not_connected", connected: false });
  }

  // Check if access token is expired (with 60s buffer)
  let accessToken = tokenRow.access_token;
  const isExpired =
    tokenRow.expires_at &&
    new Date(tokenRow.expires_at).getTime() - 60_000 < Date.now();

  if (isExpired) {
    const refreshed = await refreshAccessToken(supabase, tokenRow);
    if (refreshed) {
      accessToken = refreshed;
    } else {
      return res.status(401).json({ error: "token_expired", connected: false });
    }
  }

  // Fetch videos from TikTok Display API
  let videosData;
  try {
    const videosRes = await fetch(
      `${TIKTOK_VIDEO_LIST_URL}?fields=${VIDEO_FIELDS}`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${accessToken}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ max_count: 20 }),
      }
    );
    videosData = await videosRes.json();
  } catch (fetchErr) {
    console.error("TikTok videos fetch failed:", fetchErr);
    return res.status(502).json({ error: "tiktok_fetch_failed" });
  }

  if (videosData.error?.code && videosData.error.code !== "ok") {
    console.error("TikTok API error:", videosData.error);
    return res.status(400).json({ error: videosData.error.message || "tiktok_api_error" });
  }

  return res.status(200).json({
    connected: true,
    tiktok_user_id: tokenRow.tiktok_user_id,
    videos: videosData.data?.videos || [],
    cursor: videosData.data?.cursor,
    has_more: videosData.data?.has_more || false,
  });
}
