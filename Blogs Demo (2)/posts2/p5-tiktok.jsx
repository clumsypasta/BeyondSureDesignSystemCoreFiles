// SERIES 2 · Post 5 — TikTok / Reels (1080×1920)
// Hook: "₹3,00,000 is the number that protects your future salary"
// Creative: vertical story — dog bite → hospital bill → court → garnished wages, liability shield visual

function S2_Post5_TikTok() {
  const navy = '#0B1D2E';
  const cream = '#F4EEE4';
  const amber = '#E8A33D';
  const red = '#D64545';
  const mono = 'ui-monospace, "JetBrains Mono", monospace';

  const Step = ({ n, title, body, tone = navy }) => (
    <div style={{ display: 'flex', gap: 18, alignItems: 'flex-start' }}>
      <div style={{
        width: 48, height: 48, background: tone, color: cream,
        fontFamily: mono, fontSize: 18, display: 'flex', alignItems: 'center', justifyContent: 'center',
        flexShrink: 0,
      }}>{n}</div>
      <div style={{ flex: 1, paddingTop: 2 }}>
        <div style={{ fontFamily: '"Instrument Serif", serif', fontSize: 36, lineHeight: 1.05, color: navy }}>{title}</div>
        <div style={{ fontSize: 17, lineHeight: 1.35, color: navy, opacity: 0.75, marginTop: 4 }}>{body}</div>
      </div>
    </div>
  );

  return (
    <div style={{
      width: 1080, height: 1920, background: cream, color: navy,
      fontFamily: '"Inter", sans-serif',
      position: 'relative', overflow: 'hidden',
      boxSizing: 'border-box',
      display: 'flex', flexDirection: 'column',
    }}>
      {/* Top bar */}
      <div style={{ padding: '44px 48px 0', display: 'flex', justifyContent: 'space-between', fontFamily: mono, fontSize: 14, letterSpacing: 2, textTransform: 'uppercase' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 22, height: 22, border: `1.5px solid ${navy}`, transform: 'rotate(45deg)', position: 'relative' }}>
            <div style={{ position: 'absolute', inset: 3, background: amber }} />
          </div>
          @beyondsure
        </div>
        <div style={{ opacity: 0.5 }}>10 / 10</div>
      </div>

      {/* HOOK */}
      <div style={{ padding: '50px 60px 0' }}>
        <div style={{ fontFamily: mono, fontSize: 18, letterSpacing: 3, color: red, textTransform: 'uppercase', marginBottom: 20 }}>
          the most underrated number
        </div>
        <h1 style={{
          fontFamily: '"Instrument Serif", serif',
          fontSize: 168, lineHeight: 0.86, fontWeight: 400, letterSpacing: -3,
          margin: 0,
        }}>
          ₹3<span style={{ color: amber }}>,</span>00<span style={{ color: amber }}>,</span>000
        </h1>
        <div style={{ fontFamily: '"Instrument Serif", serif', fontSize: 52, lineHeight: 1, fontStyle: 'italic', marginTop: 12 }}>
          The shield between your savings and a stranger's hospital bill.
        </div>
      </div>

      {/* Story: 4 steps */}
      <div style={{ margin: '56px 60px 0', padding: '36px 32px', background: '#fff', border: `1.5px solid ${navy}`, display: 'flex', flexDirection: 'column', gap: 24 }}>
        <div style={{ fontFamily: mono, fontSize: 13, letterSpacing: 2, opacity: 0.6, textTransform: 'uppercase' }}>A very real scenario</div>
        <Step n="1" title="Your dog bites a guest." body="Your cousin's friend, at a birthday dinner at home." tone={amber} />
        <Step n="2" title="Hospital, plastic surgeon, tetanus." body="The bill crosses ₹2,80,000." tone={navy} />
        <Step n="3" title="They sue for negligence." body="Lawyer's fees + damages + lost wages." tone={navy} />
        <Step n="4" title="Your salary is at risk — not just your savings." body="Courts can attach future earnings." tone={red} />
      </div>

      {/* Shield payoff */}
      <div style={{ flex: 1, position: 'relative', marginTop: 32 }}>
        {/* shield graphic */}
        <svg viewBox="0 0 1080 620" preserveAspectRatio="none" style={{ position: 'absolute', bottom: 0, left: 0, width: '100%', height: '100%' }}>
          <path d="M0,200 L0,620 L1080,620 L1080,200 C800,280 540,140 280,260 C180,300 80,230 0,200 Z" fill={navy} />
        </svg>

        <div style={{ position: 'absolute', left: 60, right: 60, bottom: 280, color: cream }}>
          <div style={{ fontFamily: mono, fontSize: 14, letterSpacing: 2.5, color: amber, textTransform: 'uppercase' }}>
            what liability coverage does
          </div>
          <div style={{ fontFamily: '"Instrument Serif", serif', fontSize: 74, lineHeight: 0.95, fontWeight: 400, letterSpacing: -1.5, marginTop: 14 }}>
            It follows you <span style={{ fontStyle: 'italic', color: amber }}>anywhere</span> in the world.
          </div>
          <div style={{ fontSize: 20, marginTop: 14, maxWidth: 820, opacity: 0.85, lineHeight: 1.4 }}>
            Home. Street. Abroad. Whether it's you, your kid, or your pet — the policy defends the lawsuit and pays the damages up to your chosen limit.
          </div>
        </div>

        {/* CTA pinned */}
        <div style={{
          position: 'absolute', bottom: 56, left: 60, right: 60, color: cream,
          display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end',
        }}>
          <div>
            <div style={{ fontFamily: mono, fontSize: 13, letterSpacing: 2, opacity: 0.7, textTransform: 'uppercase', marginBottom: 8 }}>
              BEYONDSURE RECOMMENDS
            </div>
            <div style={{ fontFamily: '"Instrument Serif", serif', fontSize: 56, lineHeight: 0.95, fontStyle: 'italic' }}>
              Minimum ₹3L. Ideally ₹10L+.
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

      {/* Side rail */}
      <div style={{ position: 'absolute', right: 22, bottom: 340, display: 'flex', flexDirection: 'column', gap: 18, alignItems: 'center' }}>
        {['♡ 284K', '💬 8.1K', '↗ 22K', '⤓ SAVE'].map((t, i) => (
          <div key={i} style={{
            fontFamily: mono, fontSize: 12, letterSpacing: 1, color: cream,
            background: 'rgba(11,29,46,0.45)', padding: '8px 10px', borderRadius: 4,
            backdropFilter: 'blur(3px)',
          }}>{t}</div>
        ))}
      </div>
    </div>
  );
}

window.S2_Post5_TikTok = S2_Post5_TikTok;
