// Post 4 — X/Twitter infographic card (1600×900 — 16:9 in-feed optimal)
// Topic: Rent-a-Captive / ART market
// Format: Data-dense diagram, analyst-credible

function Post4_Twitter() {
  const navy = '#0B1D2E';
  const cream = '#F4EEE4';
  const amber = '#E8A33D';
  const mono = 'ui-monospace, "JetBrains Mono", monospace';

  const Node = ({ title, sub, style }) => (
    <div style={{
      border: `1.5px solid ${navy}`, padding: '14px 18px', background: cream,
      fontSize: 14, lineHeight: 1.3, minWidth: 150, textAlign: 'center',
      ...style,
    }}>
      <div style={{ fontWeight: 700, fontSize: 15 }}>{title}</div>
      <div style={{ fontFamily: mono, fontSize: 11, opacity: 0.6, marginTop: 4, letterSpacing: 1 }}>{sub}</div>
    </div>
  );

  return (
    <div style={{
      width: 1600, height: 900, background: cream, color: navy,
      fontFamily: '"Söhne", "Inter", -apple-system, sans-serif',
      position: 'relative', overflow: 'hidden',
      padding: 56, boxSizing: 'border-box',
      display: 'flex', flexDirection: 'column',
    }}>
      {/* top band */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontFamily: mono, fontSize: 12, letterSpacing: 2, textTransform: 'uppercase' }}>
        <span>BeyondSure · Risk Memo Nº 04</span>
        <span style={{ opacity: 0.6 }}>ALTERNATIVE RISK TRANSFER · IFSCA 2023</span>
      </div>
      <div style={{ height: 1, background: navy, marginTop: 14, opacity: 0.15 }} />

      {/* headline + lede */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.3fr 1fr', gap: 40, marginTop: 28 }}>
        <h1 style={{
          fontFamily: '"Instrument Serif", serif', fontSize: 82, lineHeight: 0.95,
          fontWeight: 400, letterSpacing: -1.5, margin: 0, textWrap: 'balance',
        }}>
          How a Pune MSME can <span style={{ fontStyle: 'italic' }}>self-insure</span> through GIFT City.
        </h1>
        <div style={{ fontSize: 17, lineHeight: 1.5, alignSelf: 'end', opacity: 0.75, maxWidth: 440 }}>
          Globally, the 1980s liability crisis priced mid-sized businesses out of commercial cover — birthing the "rent-a-captive". India's version is here: <b>IFSCA Captive Insurance Regulations, 2023</b>, based out of GIFT IFSC.
        </div>
      </div>

      {/* diagram */}
      <div style={{
        flex: 1, marginTop: 40, padding: '36px 28px',
        border: `1.5px dashed ${navy}`, background: 'rgba(11,29,46,0.02)',
        display: 'flex', flexDirection: 'column',
      }}>
        <div style={{ fontFamily: mono, fontSize: 11, letterSpacing: 2, opacity: 0.6, marginBottom: 28 }}>
          FIG. 4.1 — THE RENT-A-CAPTIVE STRUCTURE
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
          <Node title="Indian MSME" sub="CLIENT · PUNE / COIMBATORE" />
          <Arrow label="PREMIUMS" />
          <Node title="Rent-a-Captive" sub="GIFT IFSC · GUJARAT" style={{ background: amber, borderColor: navy }} />
          <Arrow label="REINSURANCE" />
          <Node title="Global Reinsurer" sub="MUNICH · SWISS · GIC" />
        </div>

        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginTop: 32, gap: 12 }}>
          <div style={{ flex: 1, borderLeft: `2px solid ${navy}`, paddingLeft: 14 }}>
            <div style={{ fontFamily: mono, fontSize: 11, letterSpacing: 1.5, opacity: 0.7 }}>WHAT YOU RENT</div>
            <div style={{ fontSize: 16, marginTop: 6, lineHeight: 1.4 }}>Capital base + admin setup of an existing GIFT-registered captive.</div>
          </div>
          <div style={{ flex: 1, borderLeft: `2px solid ${navy}`, paddingLeft: 14 }}>
            <div style={{ fontFamily: mono, fontSize: 11, letterSpacing: 1.5, opacity: 0.7 }}>WHAT YOU GET</div>
            <div style={{ fontSize: 16, marginTop: 6, lineHeight: 1.4 }}>Share of underwriting surplus + investment income on reserves.</div>
          </div>
          <div style={{ flex: 1, borderLeft: `2px solid ${amber}`, paddingLeft: 14 }}>
            <div style={{ fontFamily: mono, fontSize: 11, letterSpacing: 1.5, opacity: 0.7 }}>WHAT YOU SKIP</div>
            <div style={{ fontSize: 16, marginTop: 6, lineHeight: 1.4 }}>The ₹100 Cr minimum paid-up capital IRDAI demands for a standalone insurer.</div>
          </div>
        </div>
      </div>

      {/* footer */}
      <div style={{ marginTop: 20, display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontFamily: mono, fontSize: 12, letterSpacing: 1.5 }}>
        <span>🧵 4/5 · RT IF YOUR CFO NEEDS TO SEE THIS</span>
        <span style={{ opacity: 0.6 }}>@BEYONDSURE</span>
      </div>
    </div>
  );
}

function Arrow({ label }) {
  return (
    <div style={{ flex: 1, minWidth: 80, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <div style={{ fontFamily: 'ui-monospace, monospace', fontSize: 10, letterSpacing: 1.5, opacity: 0.6, marginBottom: 4 }}>{label}</div>
      <div style={{ width: '100%', display: 'flex', alignItems: 'center' }}>
        <div style={{ flex: 1, height: 2, background: '#0B1D2E' }} />
        <div style={{ width: 0, height: 0, borderLeft: '8px solid #0B1D2E', borderTop: '6px solid transparent', borderBottom: '6px solid transparent' }} />
      </div>
    </div>
  );
}

window.Post4_Twitter = Post4_Twitter;
