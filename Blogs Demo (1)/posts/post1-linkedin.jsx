// Post 1 — LinkedIn square (1200×1200)
// Topic: Your wallet predicts your driving / actuarial correlation
// Format: Editorial, typographic, authoritative single image

function Post1_LinkedIn() {
  const navy = '#0B1D2E';
  const cream = '#F4EEE4';
  const amber = '#E8A33D';
  const muted = 'rgba(244,238,228,0.55)';

  return (
    <div style={{
      width: 1200, height: 1200, background: navy, color: cream,
      fontFamily: '"Söhne", "Inter", -apple-system, sans-serif',
      position: 'relative', overflow: 'hidden',
      padding: 80, boxSizing: 'border-box',
      display: 'flex', flexDirection: 'column',
    }}>
      {/* Masthead */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <div style={{ width: 28, height: 28, border: `1.5px solid ${cream}`, transform: 'rotate(45deg)', position: 'relative' }}>
            <div style={{ position: 'absolute', inset: 4, background: amber }} />
          </div>
          <div style={{ fontFamily: 'ui-monospace, "JetBrains Mono", monospace', fontSize: 14, letterSpacing: 2, textTransform: 'uppercase' }}>
            BeyondSure
          </div>
        </div>
        <div style={{ fontFamily: 'ui-monospace, monospace', fontSize: 12, color: muted, letterSpacing: 1.5 }}>
          FIELD NOTES · Nº 01
        </div>
      </div>

      {/* Kicker */}
      <div style={{ marginTop: 60, fontFamily: 'ui-monospace, monospace', fontSize: 13, color: amber, letterSpacing: 2, textTransform: 'uppercase' }}>
        The Hidden Science of Risk
      </div>

      {/* Headline */}
      <h1 style={{
        fontFamily: '"Instrument Serif", "Times New Roman", serif',
        fontSize: 128, lineHeight: 0.95, fontWeight: 400,
        letterSpacing: -2, margin: '28px 0 0', textWrap: 'balance',
      }}>
        Your CIBIL score<br/>
        <span style={{ fontStyle: 'italic', color: amber }}>predicts</span><br/>
        your driving.
      </h1>

      {/* Divider */}
      <div style={{ height: 1, background: muted, margin: '52px 0 36px' }} />

      {/* Body */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.3fr', gap: 60, fontSize: 22, lineHeight: 1.5 }}>
        <div>
          <div style={{ fontFamily: 'ui-monospace, monospace', fontSize: 12, color: muted, letterSpacing: 1.5, marginBottom: 10 }}>
            THE FINDING
          </div>
          <p style={{ margin: 0, textWrap: 'pretty' }}>
            Actuarial data shows how you manage your finances is a reliable predictor of how often you'll file a motor claim.
          </p>
        </div>
        <div>
          <div style={{ fontFamily: 'ui-monospace, monospace', fontSize: 12, color: muted, letterSpacing: 1.5, marginBottom: 10 }}>
            WHY IT MATTERS
          </div>
          <p style={{ margin: 0, textWrap: 'pretty' }}>
            Under IRDAI's risk-based pricing, safe drivers no longer subsidise risky ones. Discipline on your EMIs now shows up on your premium.
          </p>
        </div>
      </div>

      {/* Footer band */}
      <div style={{ marginTop: 'auto', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
        <div>
          <div style={{ fontFamily: '"Instrument Serif", serif', fontSize: 56, lineHeight: 1, fontStyle: 'italic' }}>
            1 of 5
          </div>
          <div style={{ fontFamily: 'ui-monospace, monospace', fontSize: 12, color: muted, letterSpacing: 1.5, marginTop: 8 }}>
            A SERIES ON HOW RISK REALLY WORKS
          </div>
        </div>
        <div style={{
          border: `1.5px solid ${cream}`, padding: '14px 24px',
          fontFamily: 'ui-monospace, monospace', fontSize: 12, letterSpacing: 2,
          textTransform: 'uppercase',
        }}>
          Read the full breakdown →
        </div>
      </div>

      {/* decorative numeral */}
      <div style={{
        position: 'absolute', top: 360, right: -20,
        fontFamily: '"Instrument Serif", serif',
        fontSize: 520, lineHeight: 0.8, color: 'rgba(232,163,61,0.08)',
        fontWeight: 400, pointerEvents: 'none',
      }}>01</div>
    </div>
  );
}

window.Post1_LinkedIn = Post1_LinkedIn;
