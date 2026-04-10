import crypto from "crypto";

function generateCodeVerifier() {
  return crypto.randomBytes(32).toString("base64url");
}

function generateCodeChallenge(verifier) {
  return crypto.createHash("sha256").update(verifier).digest("base64url");
}

export default function handler(req, res) {
  const { user_id } = req.query;
  if (!user_id) {
    return res.status(400).json({ error: "user_id query parameter is required" });
  }

  const codeVerifier = generateCodeVerifier();
  const codeChallenge = generateCodeChallenge(codeVerifier);

  // Embed user_id and code_verifier in state so the callback can retrieve them
  // without needing server-side session storage
  const statePayload = Buffer.from(
    JSON.stringify({ user_id, code_verifier: codeVerifier, ts: Date.now() })
  ).toString("base64url");

  const params = new URLSearchParams({
    client_key: process.env.TIKTOK_CLIENT_KEY,
    response_type: "code",
    scope: "user.info.basic,video.list",
    redirect_uri: "https://techwide-hub.vercel.app/api/tiktok/callback",
    state: statePayload,
    code_challenge: codeChallenge,
    code_challenge_method: "S256",
  });

  return res.redirect(
    `https://www.tiktok.com/v2/auth/authorize/?${params.toString()}`
  );
}
