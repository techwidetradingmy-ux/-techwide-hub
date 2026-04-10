import { useEffect } from "react";

const TS = {
  green:     "#00c073",
  black:     "#0d1117",
  white:     "#ffffff",
  canvas:    "#f5fdf7",
  border:    "#d8f0e4",
  body:      "#4a5568",
  muted:     "#9aa5b1",
  display:   `"Bricolage Grotesque","Inter",sans-serif`,
  body_font: `"Plus Jakarta Sans","Inter",sans-serif`,
};

const FONT_IMPORT = `
@import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap');
`;

function Wordmark({ size = 26 }) {
  return (
    <span style={{ fontFamily: TS.display, fontWeight: 800, fontSize: size, letterSpacing: "-0.02em", lineHeight: 1 }}>
      <span style={{ color: TS.black }}>Vid</span>
      <span style={{ color: TS.green }}>Sync</span>
    </span>
  );
}

const Section = ({ title, children }) => (
  <section style={{ marginBottom: 32 }}>
    <h2 style={{ fontFamily: TS.display, fontWeight: 700, fontSize: 18, color: TS.black, marginBottom: 10, letterSpacing: "-0.01em" }}>
      {title}
    </h2>
    <div style={{ fontSize: 15, color: TS.body, lineHeight: 1.75 }}>{children}</div>
  </section>
);

const InfoBox = ({ icon, label, value }) => (
  <div style={{
    background: TS.white, borderRadius: 14, padding: "14px 16px",
    border: `1px solid ${TS.border}`, marginBottom: 10,
    display: "flex", gap: 14, alignItems: "flex-start",
  }}>
    <span style={{ fontSize: 22, flexShrink: 0 }}>{icon}</span>
    <div>
      <div style={{ fontSize: 14, fontWeight: 700, color: TS.black, marginBottom: 3 }}>{label}</div>
      <div style={{ fontSize: 13, color: TS.body, lineHeight: 1.6 }}>{value}</div>
    </div>
  </div>
);

export default function PrivacyPage() {
  useEffect(() => {
    const style = document.createElement("style");
    style.textContent = FONT_IMPORT + `body{background:${TS.canvas};margin:0;}*{box-sizing:border-box;}`;
    document.head.appendChild(style);
    document.title = "Privacy Policy — VidSync by Rezekii";
    return () => document.head.removeChild(style);
  }, []);

  const EFFECTIVE = "10 April 2026";

  return (
    <div style={{ minHeight: "100vh", background: TS.canvas, fontFamily: TS.body_font }}>

      {/* Header */}
      <div style={{
        background: TS.white, borderBottom: `1px solid ${TS.border}`,
        padding: "18px 24px", display: "flex", alignItems: "center", gap: 12,
        position: "sticky", top: 0, zIndex: 10,
      }}>
        <a href="/" style={{ textDecoration: "none" }}>
          <Wordmark size={22} />
        </a>
        <span style={{ fontSize: 12, color: TS.muted, fontWeight: 500 }}>by Rezekii</span>
        <span style={{ marginLeft: "auto", fontSize: 12, color: TS.muted }}>Legal</span>
      </div>

      <div style={{ maxWidth: 720, margin: "0 auto", padding: "40px 24px 80px" }}>

        {/* Page title */}
        <div style={{ marginBottom: 36 }}>
          <h1 style={{ fontFamily: TS.display, fontWeight: 800, fontSize: 34, color: TS.black, letterSpacing: "-0.02em", marginBottom: 8, lineHeight: 1.15 }}>
            Privacy Policy
          </h1>
          <p style={{ fontSize: 14, color: TS.muted }}>
            Effective date: {EFFECTIVE} &nbsp;·&nbsp; Service: VidSync (a Rezekii product)
          </p>
        </div>

        <Section title="1. Overview">
          This Privacy Policy explains how Rezekii ("we", "us", "our") collects, uses, stores, and protects information when you use VidSync ("the Service"). We are committed to handling your data responsibly and transparently. We do <strong>not</strong> sell, rent, or trade your personal data to third parties.
        </Section>

        <Section title="2. Information We Collect">
          <p style={{ marginBottom: 12 }}>When you connect your TikTok account to VidSync, we collect and store the following data:</p>

          <InfoBox icon="🔑" label="OAuth Tokens" value="Your TikTok access token and refresh token, used to make authorized API calls on your behalf. These are stored encrypted at rest in our Supabase database and are never exposed to your browser or other users." />
          <InfoBox icon="🆔" label="TikTok User ID" value="The unique identifier TikTok assigns to your account (open_id). This is used internally to link your TikTok connection to your Techwide Hub profile." />
          <InfoBox icon="🎬" label="Video Metadata" value="When you view your video library inside VidSync, we fetch metadata including video ID, title, thumbnail URL, share URL, creation date, and duration. This data is fetched in real time and is not permanently stored on our servers." />
          <InfoBox icon="👤" label="Techwide Hub Profile ID" value="Your Supabase user ID is used to associate your TikTok connection with your Techwide Hub account. No additional personal data is collected during the OAuth flow." />
        </Section>

        <Section title="3. How We Use Your Data">
          We use collected data solely to provide the Service:
          <ul style={{ paddingLeft: 20, marginTop: 8 }}>
            <li style={{ marginBottom: 6 }}>OAuth tokens are used to authenticate API requests to TikTok's Display API to fetch your video list.</li>
            <li style={{ marginBottom: 6 }}>Refresh tokens are used to obtain new access tokens when your current token expires, so you do not need to reconnect manually.</li>
            <li style={{ marginBottom: 6 }}>Video metadata is displayed to you within the VidSync interface and is not stored, analysed, or shared.</li>
            <li style={{ marginBottom: 6 }}>We do not use your data for advertising, profiling, or any purpose beyond operating the Service.</li>
          </ul>
        </Section>

        <Section title="4. Data Storage and Security">
          <p>OAuth tokens are stored in a Supabase PostgreSQL database (project region: Southeast Asia). Access to this table is restricted exclusively to Vercel serverless functions operating under a service-role key. The public application client (anon key) cannot read or write token data.</p>
          <p style={{ marginTop: 10 }}>We apply the following security measures:</p>
          <ul style={{ paddingLeft: 20, marginTop: 8 }}>
            <li style={{ marginBottom: 6 }}>Row-level security (RLS) is enabled on the <code style={{ background: TS.border, padding: "1px 5px", borderRadius: 4, fontSize: 13 }}>tiktok_tokens</code> table with no permissive policies, preventing any client-side access.</li>
            <li style={{ marginBottom: 6 }}>All data is transmitted over HTTPS / TLS 1.2+.</li>
            <li style={{ marginBottom: 6 }}>The PKCE (Proof Key for Code Exchange) extension is used throughout the OAuth flow to prevent authorization code interception attacks.</li>
            <li style={{ marginBottom: 6 }}>OAuth state parameters expire after 10 minutes.</li>
          </ul>
        </Section>

        <Section title="5. Data Retention">
          Your OAuth token record is retained for as long as your TikTok connection is active. If you disconnect TikTok via TikTok's Connected Apps settings, your tokens will no longer be usable. You may also request deletion of your token data by contacting us at the address below, and we will remove it within 30 days.
        </Section>

        <Section title="6. Third-Party Services">
          VidSync integrates with the following third-party platforms:
          <ul style={{ paddingLeft: 20, marginTop: 8 }}>
            <li style={{ marginBottom: 6 }}><strong>TikTok Display API</strong> — used to fetch your published videos. Governed by <a href="https://www.tiktok.com/legal/page/global/privacy-policy/en" target="_blank" rel="noopener noreferrer" style={{ color: TS.green }}>TikTok's Privacy Policy</a>.</li>
            <li style={{ marginBottom: 6 }}><strong>Supabase</strong> — cloud database used to store OAuth tokens. Governed by <a href="https://supabase.com/privacy" target="_blank" rel="noopener noreferrer" style={{ color: TS.green }}>Supabase's Privacy Policy</a>.</li>
            <li style={{ marginBottom: 6 }}><strong>Vercel</strong> — serverless hosting platform that executes our API routes. Governed by <a href="https://vercel.com/legal/privacy-policy" target="_blank" rel="noopener noreferrer" style={{ color: TS.green }}>Vercel's Privacy Policy</a>.</li>
          </ul>
          We do not share your data with any other third parties.
        </Section>

        <Section title="7. Your Rights">
          You have the right to:
          <ul style={{ paddingLeft: 20, marginTop: 8 }}>
            <li style={{ marginBottom: 6 }}><strong>Access</strong> — request a copy of the data we hold about you.</li>
            <li style={{ marginBottom: 6 }}><strong>Rectification</strong> — ask us to correct inaccurate data.</li>
            <li style={{ marginBottom: 6 }}><strong>Erasure</strong> — request deletion of your OAuth token data.</li>
            <li style={{ marginBottom: 6 }}><strong>Revocation</strong> — revoke TikTok access at any time via <a href="https://www.tiktok.com/setting/connected-apps" target="_blank" rel="noopener noreferrer" style={{ color: TS.green }}>TikTok's Connected Apps page</a>.</li>
          </ul>
          To exercise any of these rights, contact us at{" "}
          <a href="mailto:support@rezekii.com" style={{ color: TS.green }}>support@rezekii.com</a>.
        </Section>

        <Section title="8. Children's Privacy">
          The Service is intended for use by Techwide employees who are 18 years of age or older. We do not knowingly collect personal data from anyone under 18. If you believe a minor has used the Service, contact us immediately.
        </Section>

        <Section title="9. Changes to This Policy">
          We may update this Privacy Policy from time to time. We will notify users of material changes via the Techwide Hub application. Continued use of the Service after changes take effect constitutes acceptance of the updated policy.
        </Section>

        <Section title="10. Contact">
          For any privacy-related enquiries, please contact:<br /><br />
          <strong>Rezekii / Techwide Marketing</strong><br />
          Email: <a href="mailto:support@rezekii.com" style={{ color: TS.green }}>support@rezekii.com</a>
        </Section>

        {/* Footer */}
        <div style={{ borderTop: `1px solid ${TS.border}`, paddingTop: 24, display: "flex", gap: 20, flexWrap: "wrap" }}>
          <a href="/terms" style={{ fontSize: 13, color: TS.green, fontWeight: 600 }}>Terms of Service</a>
          <a href="/" style={{ fontSize: 13, color: TS.muted }}>← Back to App</a>
        </div>
      </div>
    </div>
  );
}
