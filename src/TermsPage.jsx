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

export default function TermsPage() {
  useEffect(() => {
    const style = document.createElement("style");
    style.textContent = FONT_IMPORT + `body{background:${TS.canvas};margin:0;}*{box-sizing:border-box;}`;
    document.head.appendChild(style);
    document.title = "Terms of Service — VidSync by Rezekii";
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

      {/* Body */}
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "40px 24px 80px" }}>

        {/* Page title */}
        <div style={{ marginBottom: 36 }}>
          <h1 style={{ fontFamily: TS.display, fontWeight: 800, fontSize: 34, color: TS.black, letterSpacing: "-0.02em", marginBottom: 8, lineHeight: 1.15 }}>
            Terms of Service
          </h1>
          <p style={{ fontSize: 14, color: TS.muted }}>
            Effective date: {EFFECTIVE} &nbsp;·&nbsp; Service: VidSync (a Rezekii product)
          </p>
        </div>

        <Section title="1. Acceptance of Terms">
          By accessing or using VidSync ("the Service"), you agree to be bound by these Terms of Service ("Terms"). If you do not agree to all of these Terms, do not use the Service. VidSync is operated by Rezekii ("we", "us", or "our").
        </Section>

        <Section title="2. Description of Service">
          VidSync is a video syncing tool that allows users to:
          <ul style={{ paddingLeft: 20, marginTop: 8 }}>
            <li style={{ marginBottom: 6 }}>Connect their TikTok account via TikTok's official OAuth 2.0 flow.</li>
            <li style={{ marginBottom: 6 }}>View and manage their published TikTok video library.</li>
            <li style={{ marginBottom: 6 }}>Cross-post videos to other platforms such as Facebook and Instagram.</li>
          </ul>
          The Service is provided as part of the Techwide Hub application and is available to authorized Techwide employees.
        </Section>

        <Section title="3. TikTok Account Connection">
          <p>By connecting your TikTok account you authorize VidSync to access the following data on your behalf:</p>
          <ul style={{ paddingLeft: 20, marginTop: 8 }}>
            <li style={{ marginBottom: 6 }}><strong>user.info.basic</strong> — your TikTok display name and profile information.</li>
            <li style={{ marginBottom: 6 }}><strong>video.list</strong> — the list of videos you have published on TikTok.</li>
          </ul>
          <p style={{ marginTop: 8 }}>We do not request permission to post, delete, or modify content on your TikTok account. You may revoke this authorization at any time via TikTok's Connected Apps settings at <a href="https://www.tiktok.com/setting/connected-apps" target="_blank" rel="noopener noreferrer" style={{ color: TS.green }}>tiktok.com/setting/connected-apps</a>.</p>
        </Section>

        <Section title="4. User Obligations">
          You agree to:
          <ul style={{ paddingLeft: 20, marginTop: 8 }}>
            <li style={{ marginBottom: 6 }}>Use the Service only for lawful purposes and in accordance with these Terms.</li>
            <li style={{ marginBottom: 6 }}>Not share, resell, or transfer your account or access credentials to any third party.</li>
            <li style={{ marginBottom: 6 }}>Not attempt to reverse-engineer, scrape, or otherwise misuse the Service's APIs.</li>
            <li style={{ marginBottom: 6 }}>Comply with TikTok's own Terms of Service and Community Guidelines when using VidSync to interact with your TikTok content.</li>
          </ul>
        </Section>

        <Section title="5. Intellectual Property">
          All rights, title, and interest in and to the Service (excluding user content) are and will remain the exclusive property of Rezekii. The TikTok logo and brand are trademarks of ByteDance Ltd. and are used solely for the purpose of identifying the TikTok platform in connection with the integration.
        </Section>

        <Section title="6. Disclaimer of Warranties">
          THE SERVICE IS PROVIDED "AS IS" AND "AS AVAILABLE" WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED. WE DO NOT WARRANT THAT THE SERVICE WILL BE UNINTERRUPTED, ERROR-FREE, OR FREE OF HARMFUL COMPONENTS. YOUR USE OF THE SERVICE IS AT YOUR SOLE RISK.
        </Section>

        <Section title="7. Limitation of Liability">
          TO THE FULLEST EXTENT PERMITTED BY LAW, REZEKII SHALL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES ARISING OUT OF OR RELATED TO YOUR USE OF THE SERVICE, EVEN IF WE HAVE BEEN ADVISED OF THE POSSIBILITY OF SUCH DAMAGES.
        </Section>

        <Section title="8. Termination">
          We reserve the right to suspend or terminate your access to the Service at any time, with or without cause, and with or without notice. Upon termination, all provisions of these Terms that by their nature should survive will survive.
        </Section>

        <Section title="9. Changes to Terms">
          We may revise these Terms from time to time. Material changes will be communicated via the Techwide Hub application. Your continued use of the Service after any such changes constitutes your acceptance of the new Terms.
        </Section>

        <Section title="10. Governing Law">
          These Terms shall be governed by and construed in accordance with the laws of Malaysia, without regard to its conflict of law provisions.
        </Section>

        <Section title="11. Contact">
          If you have any questions about these Terms, please contact us at{" "}
          <a href="mailto:support@rezekii.com" style={{ color: TS.green }}>support@rezekii.com</a>.
        </Section>

        {/* Footer */}
        <div style={{ borderTop: `1px solid ${TS.border}`, paddingTop: 24, display: "flex", gap: 20, flexWrap: "wrap" }}>
          <a href="/privacy" style={{ fontSize: 13, color: TS.green, fontWeight: 600 }}>Privacy Policy</a>
          <a href="/" style={{ fontSize: 13, color: TS.muted }}>← Back to App</a>
        </div>
      </div>
    </div>
  );
}
