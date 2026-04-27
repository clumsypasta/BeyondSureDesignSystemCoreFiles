// Post 3 — YouTube thumbnail (1280×720)
// Topic: Catastrophe bonds / securitizing disaster
// Format: High-contrast scroll-stopper

function Post3_YouTube() {
  const navy = '#0B1D2E';
  const cream = '#F4EEE4';
  const amber = '#E8A33D';
  const red = '#D64545';

  return (
    <div style={{
      width: 1280, height: 720, background: navy, color: cream,
      fontFamily: '"Söhne", "Inter", -apple-system, sans-serif',
      position: 'relative', overflow: 'hidden',
      padding: 56, boxSizing: 'border-box',
      display: 'flex',
    }}>
      {/* LEFT: Title */}
      <div style={{ flex: 1.3, display: 'flex', flexDirection: 'column', justifyContent: 'center', position: 'relative', zIndex: 2 }}>
        <div style={{
          display: 'inline-flex', alignSelf: 'flex-start', alignItems: 'center', gap: 10,
          background: red, color: cream, padding: '6px 14px',
          fontFamily: 'ui-monospace, monospace', fontSize: 13, letterSpacing: 2, textTransform: 'uppercase',
          marginBottom: 20,
        }}>
          <span style={{ width: 8, height: 8, background: cream, borderRadius: 4, animation: 'none' }} />
          EXPLAINED
        </div>
        <h1 style={{
          fontFamily: '"Instrument Serif", serif', fontSize: 108, lineHeight: 0.9,
          fontWeight: 400, letterSpacing: -2, margin: 0, textWrap: 'balance',
        }}>
          How Dalal Street <span style={{ fontStyle: 'italic', color: amber }}>insures</span> a cyclone.
        </h1>
        <div style={{ marginTop: 28, fontSize: 22, lineHeight: 1.35, maxWidth: 580, opacity: 0.8 }}>
          When Amphan wipes out coastal Bengal, a bondholder in Mumbai or Singapore takes the hit. Here's the trade.
        </div>
      </div>

      {/* RIGHT: Dramatic stat block */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-end', position: 'relative', zIndex: 2 }}>
        <div style={{
          border: `2px solid ${amber}`, padding: 28, width: 380,
          background: 'rgba(11,29,46,0.6)', backdropFilter: 'blur(2px)',
        }}>
          <div style={{ fontFamily: 'ui-monospace, monospace', fontSize: 11, letterSpacing: 2, color: amber, textTransform: 'uppercase' }}>
            CYCLONE AMPHAN · WEST BENGAL · 2020
          </div>
          <div style={{
            fontFamily: '"Instrument Serif", serif',
            fontSize: 110, lineHeight: 0.9, fontWeight: 400, letterSpacing: -2,
            marginTop: 14,
          }}>
            ₹1.02<span style={{ fontSize: 52, verticalAlign: 'top' }}>Lakh Cr</span>
          </div>
          <div style={{ marginTop: 10, fontSize: 15, opacity: 0.75, lineHeight: 1.4 }}>
            Economic damage in a single storm — the kind of hit Cat Bonds are built to absorb.
          </div>
          <div style={{ marginTop: 20, height: 1, background: 'rgba(244,238,228,0.2)' }} />
          <div style={{ marginTop: 14, display: 'flex', justifyContent: 'space-between', fontFamily: 'ui-monospace, monospace', fontSize: 11, letterSpacing: 1, color: 'rgba(244,238,228,0.6)' }}>
            <span>RISK → CAPITAL MKTS</span>
            <span>IFSCA · GIFT CITY READY</span>
          </div>
        </div>
      </div>

      {/* Hurricane swirl backdrop (pure CSS) */}
      <div style={{
        position: 'absolute', right: -220, bottom: -220, width: 900, height: 900,
        borderRadius: '50%',
        background: `conic-gradient(from 0deg, transparent, rgba(232,163,61,0.12), transparent 40%)`,
        filter: 'blur(2px)', pointerEvents: 'none', zIndex: 1,
      }} />
      <div style={{
        position: 'absolute', right: -140, bottom: -140, width: 600, height: 600,
        borderRadius: '50%', border: '1px dashed rgba(232,163,61,0.25)',
        pointerEvents: 'none', zIndex: 1,
      }} />

      {/* Channel band */}
      <div style={{
        position: 'absolute', top: 24, left: 56, right: 56,
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        fontFamily: 'ui-monospace, monospace', fontSize: 12, letterSpacing: 2, textTransform: 'uppercase',
        color: 'rgba(244,238,228,0.5)', zIndex: 3,
      }}>
        <span>BEYONDSURE · THE RISK DESK</span>
        <span>EP. 03 · 8 MIN</span>
      </div>

      {/* Duration chip (like YT) */}
      <div style={{
        position: 'absolute', bottom: 20, right: 20,
        background: 'rgba(0,0,0,0.85)', color: cream,
        padding: '4px 8px', fontSize: 14, fontFamily: 'ui-monospace, monospace',
        borderRadius: 3, zIndex: 3,
      }}>8:12</div>
    </div>
  );
}

window.Post3_YouTube = Post3_YouTube;
