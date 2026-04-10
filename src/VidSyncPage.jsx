import { useState, useEffect } from "react";

// ── VidSync / Rezekii brand tokens ──────────────────────────────────────
const TS = {
  green:       "#00c073",
  greenHover:  "#009a5c",
  cyan:        "#25f4ee",
  black:       "#0d1117",
  white:       "#ffffff",
  canvas:      "#f5fdf7",
  border:      "#d8f0e4",
  body:        "#4a5568",
  muted:       "#9aa5b1",
  display:     `"Bricolage Grotesque","Inter",sans-serif`,
  body_font:   `"Plus Jakarta Sans","Inter",sans-serif`,
};

const FONT_IMPORT = `
@import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap');
`;

function addRipple(e) {
  const el = e.currentTarget;
  if (!el) return;
  const rect = el.getBoundingClientRect();
  const dot = document.createElement("div");
  dot.className = "ripple-dot";
  dot.style.left = (e.clientX - rect.left) + "px";
  dot.style.top  = (e.clientY - rect.top)  + "px";
  el.appendChild(dot);
  setTimeout(() => dot.remove(), 500);
}

function Wordmark({ size = 26 }) {
  return (
    <span style={{ fontFamily: TS.display, fontWeight: 800, fontSize: size, letterSpacing: "-0.02em", lineHeight: 1 }}>
      <span style={{ color: TS.black }}>Vid</span>
      <span style={{ color: TS.green }}>Sync</span>
    </span>
  );
}

function VideoCard({ video }) {
  const date = video.create_time
    ? new Date(video.create_time * 1000).toLocaleDateString("en-MY", {
        day: "numeric", month: "short", year: "numeric",
      })
    : null;

  const durSec = video.duration;
  const durFmt = durSec != null
    ? `${Math.floor(durSec / 60)}:${String(durSec % 60).padStart(2, "0")}`
    : null;

  return (
    <div style={{
      background: TS.white,
      borderRadius: 16,
      overflow: "hidden",
      border: `1px solid ${TS.border}`,
      boxShadow: "0 2px 8px rgba(0,192,115,.07)",
      display: "flex",
      flexDirection: "column",
    }}>
      {/* Thumbnail */}
      <div style={{ position: "relative", aspectRatio: "9/16", background: TS.black, overflow: "hidden" }}>
        {video.cover_image_url ? (
          <img
            src={video.cover_image_url}
            alt={video.title || "TikTok video"}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        ) : (
          <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <span style={{ fontSize: 36 }}>🎵</span>
          </div>
        )}
        {durFmt && (
          <div style={{
            position: "absolute", bottom: 8, right: 8,
            background: "rgba(13,17,23,.75)", borderRadius: 6,
            padding: "2px 7px", fontSize: 12, color: TS.white, fontFamily: TS.body_font, fontWeight: 600,
          }}>
            {durFmt}
          </div>
        )}
      </div>

      {/* Meta */}
      <div style={{ padding: "12px 12px 14px" }}>
        {video.title && (
          <div style={{
            fontSize: 13, color: TS.black, fontFamily: TS.body_font, fontWeight: 600,
            lineHeight: 1.4, marginBottom: 6,
            display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden",
          }}>
            {video.title}
          </div>
        )}
        {date && (
          <div style={{ fontSize: 11, color: TS.muted, fontFamily: TS.body_font, marginBottom: 10 }}>
            {date}
          </div>
        )}
        {video.share_url && (
          <a
            href={video.share_url}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "flex", alignItems: "center", justifyContent: "center", gap: 5,
              background: TS.canvas, border: `1px solid ${TS.border}`,
              borderRadius: 10, padding: "8px 12px",
              fontSize: 12, color: TS.green, fontFamily: TS.body_font, fontWeight: 700,
              textDecoration: "none",
            }}
          >
            ↗ View on TikTok
          </a>
        )}
      </div>
    </div>
  );
}

export default function VidSyncPage({ profile, onBack, initialConnected }) {
  const [status, setStatus]   = useState(initialConnected ? "connected" : "idle");
  const [videos, setVideos]   = useState([]);
  const [errMsg, setErrMsg]   = useState(null);
  const [loadingVids, setLoadingVids] = useState(false);

  // Inject Google Fonts once
  useEffect(() => {
    const style = document.createElement("style");
    style.textContent = FONT_IMPORT;
    document.head.appendChild(style);
    return () => document.head.removeChild(style);
  }, []);

  // Auto-fetch videos if we arrive here already connected
  useEffect(() => {
    if (status === "connected") fetchVideos();
  }, [status]); // eslint-disable-line

  const fetchVideos = async () => {
    setLoadingVids(true);
    setErrMsg(null);
    try {
      const res = await fetch(`/api/tiktok/videos?user_id=${profile.id}`);
      const data = await res.json();

      if (!res.ok) {
        if (data.connected === false) {
          setStatus("idle");
          setVideos([]);
        } else {
          setErrMsg(data.error || "Failed to load videos.");
        }
        return;
      }

      setVideos(data.videos || []);
      setStatus("connected");
    } catch {
      setErrMsg("Network error — please try again.");
    } finally {
      setLoadingVids(false);
    }
  };

  const handleConnect = () => {
    window.location.href = `/api/tiktok/auth?user_id=${profile.id}`;
  };

  const handleDisconnectHelp = () => {
    window.open("https://www.tiktok.com/setting/connected-apps", "_blank", "noopener");
  };

  return (
    <div style={{ minHeight: "100%", background: TS.canvas, fontFamily: TS.body_font }}>

      {/* ── Header ─────────────────────────────────────────────── */}
      <div style={{
        background: "rgba(245,253,247,.96)",
        backdropFilter: "blur(20px)", WebkitBackdropFilter: "blur(20px)",
        borderBottom: `1px solid ${TS.border}`,
        padding: "14px 16px 12px",
        display: "flex", alignItems: "center", gap: 12,
        position: "sticky", top: 0, zIndex: 20,
      }}>
        <button
          onClick={onBack}
          className="btn"
          style={{ background: "none", border: "none", cursor: "pointer", fontSize: 20, color: TS.green, fontWeight: 700, padding: 0, lineHeight: 1 }}
        >←</button>
        <Wordmark size={22} />
        <div style={{ marginLeft: 4, fontSize: 12, color: TS.muted, fontFamily: TS.body_font, fontWeight: 500 }}>
          by Rezekii
        </div>
        {status === "connected" && (
          <button
            onClick={fetchVideos}
            disabled={loadingVids}
            className="btn"
            style={{ marginLeft: "auto", fontSize: 13, color: TS.green, fontWeight: 700, background: `${TS.green}15`, border: "none", borderRadius: 99, padding: "5px 13px", cursor: "pointer", fontFamily: TS.body_font }}
          >
            {loadingVids ? "…" : "Refresh"}
          </button>
        )}
      </div>

      <div style={{ padding: "20px 16px 40px" }}>

        {/* ── Connect card (not yet connected) ───────────────── */}
        {status === "idle" && (
          <div className="fade">
            {/* Hero */}
            <div style={{
              background: `linear-gradient(135deg, ${TS.black}, #1a2535)`,
              borderRadius: 20, padding: "32px 24px 28px",
              textAlign: "center", marginBottom: 16, position: "relative", overflow: "hidden",
            }}>
              <div style={{ position: "absolute", top: -30, right: -30, width: 130, height: 130, borderRadius: "50%", background: `${TS.green}18`, pointerEvents: "none" }} />
              <div style={{ position: "absolute", bottom: -20, left: -20, width: 90, height: 90, borderRadius: "50%", background: `${TS.cyan}12`, pointerEvents: "none" }} />
              <div style={{ fontSize: 52, marginBottom: 16 }}>📲</div>
              <div style={{ fontFamily: TS.display, fontWeight: 800, fontSize: 26, color: TS.white, letterSpacing: "-0.02em", marginBottom: 8, lineHeight: 1.15 }}>
                Connect your<br />TikTok account
              </div>
              <div style={{ fontSize: 14, color: "rgba(255,255,255,.55)", lineHeight: 1.6, maxWidth: 260, margin: "0 auto 24px" }}>
                Sync your published videos to cross-post to Facebook & Instagram in one tap.
              </div>
              <button
                onClick={handleConnect}
                className="btn-primary ripple-container"
                onPointerDown={addRipple}
                style={{
                  background: TS.green, color: TS.white, border: "none",
                  borderRadius: 12, padding: "15px 32px",
                  fontSize: 16, fontWeight: 700, cursor: "pointer", fontFamily: TS.body_font,
                  display: "inline-flex", alignItems: "center", gap: 8,
                }}
              >
                Connect TikTok
              </button>
            </div>

            {/* Feature pills */}
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {[
                ["📹", "Fetch published videos",    "Pull your TikTok library automatically"],
                ["🔗", "Cross-post to FB & IG",     "Share to other platforms with one click"],
                ["🔒", "Secure OAuth 2.0",          "We never store your TikTok password"],
              ].map(([icon, title, desc]) => (
                <div key={title} style={{
                  background: TS.white, borderRadius: 16, padding: "14px 16px",
                  border: `1px solid ${TS.border}`,
                  display: "flex", gap: 14, alignItems: "center",
                }}>
                  <div style={{ fontSize: 24, flexShrink: 0 }}>{icon}</div>
                  <div>
                    <div style={{ fontSize: 15, fontWeight: 700, color: TS.black, fontFamily: TS.display }}>{title}</div>
                    <div style={{ fontSize: 13, color: TS.body, marginTop: 2 }}>{desc}</div>
                  </div>
                </div>
              ))}
            </div>

            <div style={{ textAlign: "center", fontSize: 12, color: TS.muted, marginTop: 20, lineHeight: 1.7 }}>
              By connecting, you agree to VidSync's{" "}
              <a href="/terms" target="_blank" rel="noopener noreferrer" style={{ color: TS.green, fontWeight: 600 }}>Terms of Service</a>
              {" "}and{" "}
              <a href="/privacy" target="_blank" rel="noopener noreferrer" style={{ color: TS.green, fontWeight: 600 }}>Privacy Policy</a>.
            </div>
          </div>
        )}

        {/* ── Loading spinner ─────────────────────────────────── */}
        {status === "loading" && (
          <div style={{ textAlign: "center", padding: "60px 0", color: TS.muted, fontSize: 15 }}>
            <div style={{ width: 28, height: 28, border: `3px solid ${TS.border}`, borderTop: `3px solid ${TS.green}`, borderRadius: "50%", animation: "spin .7s linear infinite", margin: "0 auto 14px" }} />
            Connecting…
          </div>
        )}

        {/* ── Error state ─────────────────────────────────────── */}
        {errMsg && (
          <div className="fade" style={{
            background: "#fff5f5", border: "1px solid #fed7d7", borderRadius: 14,
            padding: "14px 16px", marginBottom: 16, display: "flex", gap: 10, alignItems: "flex-start",
          }}>
            <span style={{ fontSize: 18, flexShrink: 0 }}>⚠️</span>
            <div>
              <div style={{ fontSize: 14, color: "#c53030", fontWeight: 600, marginBottom: 4 }}>Something went wrong</div>
              <div style={{ fontSize: 13, color: "#9b2c2c" }}>{errMsg}</div>
            </div>
            <button onClick={() => setErrMsg(null)} style={{ marginLeft: "auto", background: "none", border: "none", cursor: "pointer", fontSize: 16, color: "#c53030", flexShrink: 0 }}>✕</button>
          </div>
        )}

        {/* ── Connected: video grid ───────────────────────────── */}
        {status === "connected" && (
          <div className="fade">
            {/* Connected badge */}
            <div style={{
              background: TS.white, borderRadius: 16, padding: "14px 16px",
              border: `1px solid ${TS.border}`, marginBottom: 16,
              display: "flex", alignItems: "center", gap: 12,
            }}>
              <div style={{
                width: 36, height: 36, borderRadius: "50%",
                background: `${TS.green}18`, display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 18, flexShrink: 0,
              }}>
                ✓
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 15, fontWeight: 700, color: TS.green, fontFamily: TS.display }}>TikTok Connected</div>
                <div style={{ fontSize: 13, color: TS.muted }}>Your videos are synced below</div>
              </div>
              <button
                onClick={handleDisconnectHelp}
                className="btn"
                style={{ fontSize: 12, color: TS.muted, background: "none", border: `1px solid ${TS.border}`, borderRadius: 8, padding: "5px 10px", cursor: "pointer", fontFamily: TS.body_font }}
              >
                Manage
              </button>
            </div>

            {loadingVids && (
              <div style={{ textAlign: "center", padding: "30px 0", color: TS.muted, fontSize: 14 }}>
                <div style={{ width: 22, height: 22, border: `2px solid ${TS.border}`, borderTop: `2px solid ${TS.green}`, borderRadius: "50%", animation: "spin .7s linear infinite", margin: "0 auto 10px" }} />
                Loading videos…
              </div>
            )}

            {!loadingVids && videos.length === 0 && (
              <div style={{
                background: TS.white, borderRadius: 16, padding: "40px 24px",
                border: `1px solid ${TS.border}`, textAlign: "center",
              }}>
                <div style={{ fontSize: 40, marginBottom: 12 }}>🎬</div>
                <div style={{ fontSize: 16, fontWeight: 700, color: TS.black, fontFamily: TS.display, marginBottom: 6 }}>No videos yet</div>
                <div style={{ fontSize: 14, color: TS.muted }}>Publish a video on TikTok and it will appear here.</div>
              </div>
            )}

            {!loadingVids && videos.length > 0 && (
              <>
                <div style={{ fontSize: 13, color: TS.muted, fontWeight: 600, marginBottom: 12, textTransform: "uppercase", letterSpacing: ".4px" }}>
                  {videos.length} Video{videos.length !== 1 ? "s" : ""}
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                  {videos.map(v => <VideoCard key={v.id} video={v} />)}
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
