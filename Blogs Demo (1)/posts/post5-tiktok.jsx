// Post 5 — TikTok / Reels vertical cover (1080×1920)
// Topic: Flood misconception / adverse selection
// Format: Stat-first, vertical, mobile-thumb-stopper

function Post5_TikTok() {
  const navy = '#0B1D2E';
  const cream = '#F4EEE4';
  const amber = '#E8A33D';
  const blue = '#4A8FB8'; // water tone
  const mono = 'ui-monospace, "JetBrains Mono", monospace';

  // Fake wave
  const waveH = 480;

  return (
    <div style={{
      width: 1080, height: 1920, background: cream, color: navy,
      fontFamily: '"Söhne", "Inter", -apple-system, sans-serif',
      position: 'relative', overflow: 'hidden',
      boxSizing: 'border-box',
      display: 'flex', flexDirection: 'column',
    }}>
      {/* top bar like TikTok */}
      <div style={{ padding: '44px 48px 0', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontFamily: mono, fontSize: 14, letterSpacing: 2, textTransform: 'uppercase', color: navy }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 22, height: 22, border: `1.5px solid ${navy}`, transform: 'rotate(45deg)', position: 'relative' }}>
            <div style={{ position: 'absolute', inset: 3, background: amber }} />
          </div>
          @beyondsure
        </div>
        <div style={{ opacity: 0.5 }}>05 / 05</div>
      </div>

      {/* HOOK */}
      <div style={{ padding: '60px 60px 0' }}>
        <div style={{ fontFamily: mono, fontSize: 18, letterSpacing: 3, color: amber, textTransform: 'uppercase', marginBottom: 20 }}>
          ⚠ wait — what?
        </div>
        <h1 style={{
          fontFamily: '"Instrument Serif", serif',
          fontSize: 146, lineHeight: 0.92, fontWeight: 400, letterSpacing: -2,
          margin: 0, textWrap: 'balance',
        }}>
          Your home <span style={{ fontStyle: 'italic' }}>isn't</span> in a flood zone.
        </h1>
        <h2 style={{
          fontFamily: '"Instrument Serif", serif',
          fontSize: 86, lineHeight: 0.95, fontWeight: 400, letterSpacing: -1,
          margin: '28px 0 0',
          color: amber,
        }}>
          It's still going to flood.
        </h2>
      </div>

      {/* Big stat wedge */}
      <div style={{
        margin: '50px 60px 0', padding: '40px 36px',
        background: navy, color: cream, position: 'relative',
      }}>
        <div style={{ fontFamily: mono, fontSize: 14, letterSpacing: 2, color: amber, textTransform: 'uppercase' }}>
          Mumbai 2005 · Chennai 2015 · Bengaluru 2022
        </div>
        <div style={{ fontFamily: '"Instrument Serif", serif', fontSize: 220, lineHeight: 0.9, fontWeight: 400, letterSpacing: -4, marginTop: 14 }}>
          1 in 4
        </div>
        <div style={{ fontSize: 28, lineHeight: 1.3, marginTop: 10, maxWidth: 780 }}>
          flood claims come from areas nobody calls a “flood zone” — posh colonies, IT parks, tier-1 societies.
        </div>
      </div>

      {/* Wave */}
      <div style={{ flex: 1, position: 'relative', marginTop: 36 }}>
        <svg viewBox="0 0 1080 480" preserveAspectRatio="none" style={{ position: 'absolute', bottom: 0, left: 0, width: '100%', height: waveH }}>
          <path d="M0,120 C180,40 360,200 540,140 C720,80 900,220 1080,160 L1080,480 L0,480 Z" fill={blue} opacity="0.9" />
          <path d="M0,220 C180,150 360,280 540,240 C720,200 900,300 1080,260 L1080,480 L0,480 Z" fill={navy} />
        </svg>

        {/* Floating fact cards */}
        <div style={{ position: 'absolute', top: 40, left: 60, right: 60, display: 'flex', flexDirection: 'column', gap: 18 }}>
          <FactPill tag="FACT 01" body="Floods cause the majority of India's natural-disaster losses every year." />
          <FactPill tag="FACT 02" body="Most standard home policies need a separate STFI / flood add-on." />
          <FactPill tag="FACT 03" body="Insurers impose a waiting period — can't buy cover once the IMD warning drops." />
        </div>

        {/* Final CTA pinned */}
        <div style={{
          position: 'absolute', bottom: 56, left: 60, right: 60, color: cream,
          display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end',
        }}>
          <div>
            <div style={{ fontFamily: mono, fontSize: 14, letterSpacing: 2, opacity: 0.7, textTransform: 'uppercase', marginBottom: 10 }}>
              20-YR HOME LOAN · COASTAL / LOW-LYING
            </div>
            <div style={{ fontFamily: '"Instrument Serif", serif', fontSize: 64, lineHeight: 0.95, fontStyle: 'italic' }}>
              Worth the ₹. Trust.
            </div>
          </div>
          <div style={{
            border: `2px solid ${cream}`, color: cream, padding: '14px 22px',
            fontFamily: mono, fontSize: 14, letterSpacing: 2, textTransform: 'uppercase',
          }}>
            Link in bio →
          </div>
        </div>
      </div>

      {/* TikTok-style side rail */}
      <div style={{ position: 'absolute', right: 24, bottom: 320, display: 'flex', flexDirection: 'column', gap: 22, alignItems: 'center' }}>
        {['♡ 124K', '💬 3.2K', '↗ 8.8K', '⤓ SAVE'].map((t, i) => (
          <div key={i} style={{
            fontFamily: mono, fontSize: 12, letterSpacing: 1, color: cream,
            background: 'rgba(11,29,46,0.35)', padding: '8px 10px', borderRadius: 4,
            backdropFilter: 'blur(3px)',
          }}>{t}</div>
        ))}
      </div>
    </div>
  );
}

function FactPill({ tag, body }) {
  return (
    <div style={{
      background: 'rgba(244,238,228,0.96)',
      border: '1.5px solid #0B1D2E',
      padding: '16px 20px', display: 'flex', gap: 16, alignItems: 'flex-start',
      boxShadow: '6px 6px 0 #0B1D2E',
    }}>
      <div style={{ fontFamily: 'ui-monospace, monospace', fontSize: 12, letterSpacing: 2, color: '#0B1D2E', background: '#E8A33D', padding: '4px 8px', flexShrink: 0, marginTop: 2 }}>
        {tag}
      </div>
      <div style={{ fontSize: 22, lineHeight: 1.35, color: '#0B1D2E' }}>{body}</div>
    </div>
  );
}

window.Post5_TikTok = Post5_TikTok;
