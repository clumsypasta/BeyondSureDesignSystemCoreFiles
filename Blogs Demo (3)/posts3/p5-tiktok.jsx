// SERIES 3 · Post 5 — TikTok / Reels (1080×1920)
// Hook: "NCB isn't a reward. It's a weapon."
function S3_Post5_TikTok() {
  const navy = '#0B1D2E', cream = '#F4EEE4', amber = '#E8A33D', red = '#D64545';
  const mono = 'ui-monospace, "JetBrains Mono", monospace';
  return (
    <div style={{ width: 1080, height: 1920, background: cream, color: navy,
      fontFamily: 'Inter, sans-serif', position: 'relative', overflow: 'hidden',
      boxSizing: 'border-box', display: 'flex', flexDirection: 'column' }}>
      <div style={{ padding: '44px 48px 0', display: 'flex', justifyContent: 'space-between', fontFamily: mono, fontSize: 14, letterSpacing: 2, textTransform: 'uppercase' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 22, height: 22, border: `1.5px solid ${navy}`, transform: 'rotate(45deg)', position: 'relative' }}>
            <div style={{ position: 'absolute', inset: 3, background: amber }} />
          </div>
          @beyondsure
        </div>
        <div style={{ opacity: 0.5 }}>05 / 05</div>
      </div>

      <div style={{ padding: '56px 60px 0' }}>
        <div style={{ fontFamily: mono, fontSize: 18, letterSpacing: 3, color: red, textTransform: 'uppercase', marginBottom: 18 }}>
          STOP treating it like a trophy
        </div>
        <h1 style={{ fontFamily: '"Instrument Serif", serif', fontSize: 170, lineHeight: 0.86, fontWeight: 400, letterSpacing: -3, margin: 0 }}>
          Your NCB<br/><span style={{ fontStyle: 'italic', color: amber }}>is not</span><br/>a reward.
        </h1>
        <h2 style={{ fontFamily: '"Instrument Serif", serif', fontSize: 58, lineHeight: 1, fontStyle: 'italic', margin: '20px 0 0' }}>
          It's a pricing lever the insurer gives you.<br/>And can take back in 1 click.
        </h2>
      </div>

      {/* NCB ladder - dramatic */}
      <div style={{ margin: '50px 60px 0', padding: '36px 28px', background: navy, color: cream }}>
        <div style={{ fontFamily: mono, fontSize: 13, letterSpacing: 2, color: amber, textTransform: 'uppercase', marginBottom: 16 }}>
          FIVE YEARS OF DISCIPLINE
        </div>
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: 8, height: 220 }}>
          {[20, 25, 35, 45, 50].map((v, i) => (
            <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
              <div style={{ fontFamily: mono, fontSize: 14, fontWeight: 600 }}>{v}%</div>
              <div style={{ width: '100%', height: `${v * 3.6}px`, background: amber, opacity: 0.4 + (i * 0.15) }} />
              <div style={{ fontFamily: mono, fontSize: 12, opacity: 0.6 }}>Y{i+1}</div>
            </div>
          ))}
          {/* arrow + reset bar */}
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
            <div style={{ fontFamily: mono, fontSize: 14, fontWeight: 600, color: red }}>0%</div>
            <div style={{ width: '100%', height: 8, background: red }} />
            <div style={{ fontFamily: mono, fontSize: 12, color: red, fontWeight: 700 }}>CLAIM</div>
          </div>
        </div>
        <div style={{ fontSize: 20, opacity: 0.85, marginTop: 20, lineHeight: 1.35 }}>
          One claim. The ladder collapses.
        </div>
      </div>

      {/* The rule */}
      <div style={{ flex: 1, position: 'relative', marginTop: 36 }}>
        <svg viewBox="0 0 1080 600" preserveAspectRatio="none" style={{ position: 'absolute', bottom: 0, left: 0, width: '100%', height: '100%' }}>
          <path d="M0,180 C200,100 450,240 700,160 C880,100 1000,200 1080,170 L1080,600 L0,600 Z" fill={amber} opacity="0.9" />
          <path d="M0,280 C200,220 450,340 700,280 C880,240 1000,300 1080,270 L1080,600 L0,600 Z" fill={navy} />
        </svg>

        <div style={{ position: 'absolute', left: 60, right: 60, top: 80, color: navy }}>
          <div style={{ padding: 24, background: cream, border: `2px solid ${navy}`, boxShadow: `8px 8px 0 ${navy}` }}>
            <div style={{ fontFamily: mono, fontSize: 12, letterSpacing: 2, opacity: 0.6, textTransform: 'uppercase' }}>The consultant's rule</div>
            <div style={{ fontFamily: '"Instrument Serif", serif', fontSize: 44, lineHeight: 1.1, marginTop: 10, fontStyle: 'italic' }}>
              Claim decisions should be <u>strategic</u>, not emotional.
            </div>
          </div>
        </div>

        <div style={{ position: 'absolute', bottom: 56, left: 60, right: 60, color: cream, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
          <div>
            <div style={{ fontFamily: mono, fontSize: 13, letterSpacing: 2, opacity: 0.8, textTransform: 'uppercase', marginBottom: 8 }}>
              BEFORE YOU FILE
            </div>
            <div style={{ fontFamily: '"Instrument Serif", serif', fontSize: 56, lineHeight: 0.95, fontStyle: 'italic' }}>
              Check the NCB table.<br/>Then decide.
            </div>
          </div>
          <div style={{ border: `2px solid ${cream}`, color: cream, padding: '14px 22px', fontFamily: mono, fontSize: 14, letterSpacing: 2, textTransform: 'uppercase' }}>
            Link in bio →
          </div>
        </div>
      </div>

      <div style={{ position: 'absolute', right: 22, bottom: 380, display: 'flex', flexDirection: 'column', gap: 18, alignItems: 'center' }}>
        {['♡ 312K', '💬 9.4K', '↗ 26K', '⤓ SAVE'].map((t, i) => (
          <div key={i} style={{ fontFamily: mono, fontSize: 12, letterSpacing: 1, color: cream,
            background: 'rgba(11,29,46,0.45)', padding: '8px 10px', borderRadius: 4, backdropFilter: 'blur(3px)' }}>{t}</div>
        ))}
      </div>
    </div>
  );
}
window.S3_Post5_TikTok = S3_Post5_TikTok;
