// SERIES 3 · Post 1 — LinkedIn (1200×1200)
// Hook: "Comprehensive" is a word, not a promise — depreciation gap
function S3_Post1_LinkedIn() {
  const navy = '#0B1D2E', cream = '#F4EEE4', amber = '#E8A33D', red = '#D64545';
  const mono = 'ui-monospace, "JetBrains Mono", monospace';
  return (
    <div style={{ width: 1200, height: 1200, background: navy, color: cream,
      fontFamily: 'Inter, sans-serif', padding: 80, boxSizing: 'border-box',
      position: 'relative', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <div style={{ width: 28, height: 28, border: `1.5px solid ${cream}`, transform: 'rotate(45deg)', position: 'relative' }}>
            <div style={{ position: 'absolute', inset: 4, background: amber }} />
          </div>
          <div style={{ fontFamily: mono, fontSize: 14, letterSpacing: 2, textTransform: 'uppercase' }}>BeyondSure</div>
        </div>
        <div style={{ fontFamily: mono, fontSize: 12, letterSpacing: 1.8, opacity: 0.5 }}>MISCONCEPTION Nº 01 / 05</div>
      </div>

      <div style={{ fontFamily: mono, fontSize: 13, letterSpacing: 2, color: amber, textTransform: 'uppercase', marginTop: 60 }}>
        The most misleading word in motor insurance
      </div>
      <h1 style={{ fontFamily: '"Instrument Serif", serif', fontSize: 186, lineHeight: 0.88,
        fontWeight: 400, letterSpacing: -3, margin: '20px 0 0' }}>
        "Compre-<br/>hensive"<br/><span style={{ fontStyle: 'italic', color: amber }}>isn't.</span>
      </h1>

      <div style={{ marginTop: 48, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
        <div style={{ padding: 24, border: `1.5px solid ${cream}` }}>
          <div style={{ fontFamily: mono, fontSize: 11, letterSpacing: 1.5, opacity: 0.6 }}>YOU ASSUME</div>
          <div style={{ fontFamily: '"Instrument Serif", serif', fontSize: 36, lineHeight: 1, marginTop: 8 }}>Full protection.</div>
          <div style={{ fontSize: 15, opacity: 0.75, marginTop: 8, lineHeight: 1.4 }}>New car. New parts. Back on the road.</div>
        </div>
        <div style={{ padding: 24, background: red, color: cream }}>
          <div style={{ fontFamily: mono, fontSize: 11, letterSpacing: 1.5, opacity: 0.8 }}>POLICY PAYS</div>
          <div style={{ fontFamily: '"Instrument Serif", serif', fontSize: 36, lineHeight: 1, marginTop: 8 }}>Market value today.</div>
          <div style={{ fontSize: 15, opacity: 0.85, marginTop: 8, lineHeight: 1.4 }}>Minus depreciation on every part.</div>
        </div>
      </div>

      <div style={{ marginTop: 40, padding: 30, background: amber, color: navy }}>
        <div style={{ fontFamily: mono, fontSize: 12, letterSpacing: 2, textTransform: 'uppercase' }}>The gap claimants discover too late</div>
        <div style={{ fontFamily: '"Instrument Serif", serif', fontSize: 120, lineHeight: 0.9, marginTop: 6, letterSpacing: -2 }}>
          30–50<span style={{ fontSize: 60, verticalAlign: 'top' }}>%</span>
        </div>
        <div style={{ fontSize: 18, marginTop: 6, lineHeight: 1.35 }}>
          Typical shortfall between your repair bill and the cheque you actually receive.
        </div>
      </div>

      <div style={{ marginTop: 'auto', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
        <div style={{ fontFamily: '"Instrument Serif", serif', fontSize: 34, fontStyle: 'italic', lineHeight: 1.1, maxWidth: 760 }}>
          Insure the <u>financial outcome</u> — not the car.
        </div>
        <div style={{ border: `1.5px solid ${cream}`, padding: '12px 20px', fontFamily: mono, fontSize: 11, letterSpacing: 2, textTransform: 'uppercase' }}>
          Series →
        </div>
      </div>
    </div>
  );
}
window.S3_Post1_LinkedIn = S3_Post1_LinkedIn;
