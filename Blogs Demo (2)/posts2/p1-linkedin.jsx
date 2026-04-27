// SERIES 2 · Post 1 — LinkedIn (1200×1200)
// Hook: Your policy covers 16 perils. A flood is the 17th — the one that walks right past the list.
// Creative device: typographic grid of 16 perils, one glowing "missing" 17th slot

function S2_Post1_LinkedIn() {
  const navy = '#0B1D2E';
  const cream = '#F4EEE4';
  const amber = '#E8A33D';
  const red = '#D64545';
  const mono = 'ui-monospace, "JetBrains Mono", monospace';

  const perils = [
    'Fire', 'Lightning', 'Windstorm', 'Hail',
    'Explosion', 'Riot', 'Aircraft', 'Vehicles',
    'Smoke', 'Vandalism', 'Theft', 'Volcanic Eruption',
    'Falling Objects', 'Ice / Snow', 'Water Discharge', 'Freezing',
  ];

  return (
    <div style={{
      width: 1200, height: 1200, background: cream, color: navy,
      fontFamily: '"Inter", -apple-system, sans-serif',
      padding: 72, boxSizing: 'border-box', position: 'relative', overflow: 'hidden',
      display: 'flex', flexDirection: 'column',
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ width: 26, height: 26, border: `1.5px solid ${navy}`, transform: 'rotate(45deg)', position: 'relative' }}>
            <div style={{ position: 'absolute', inset: 4, background: amber }} />
          </div>
          <div style={{ fontFamily: mono, fontSize: 14, letterSpacing: 2, textTransform: 'uppercase' }}>BeyondSure</div>
        </div>
        <div style={{ fontFamily: mono, fontSize: 12, letterSpacing: 1.8, opacity: 0.55 }}>FIELD NOTES · Nº 06</div>
      </div>

      <div style={{ fontFamily: mono, fontSize: 13, letterSpacing: 2, color: red, textTransform: 'uppercase', marginTop: 56 }}>
        The exclusion trap
      </div>
      <h1 style={{
        fontFamily: '"Instrument Serif", serif', fontSize: 110, lineHeight: 0.9,
        fontWeight: 400, letterSpacing: -2, margin: '18px 0 0', textWrap: 'balance',
      }}>
        Your policy<br/>has <span style={{ fontStyle: 'italic' }}>16 doors.</span>
      </h1>
      <div style={{ fontSize: 22, marginTop: 16, maxWidth: 720, opacity: 0.75, lineHeight: 1.4 }}>
        A flood walks through the 17th — and the contract says nothing about it.
      </div>

      {/* 4x4 grid + 1 highlighted missing cell */}
      <div style={{ marginTop: 40, display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8, flex: 1 }}>
        {perils.map((p, i) => (
          <div key={i} style={{
            background: navy, color: cream, padding: '16px 14px',
            display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
            fontFamily: mono, position: 'relative',
          }}>
            <div style={{ fontSize: 10, letterSpacing: 1.5, opacity: 0.5 }}>{String(i + 1).padStart(2, '0')}</div>
            <div style={{ fontSize: 18, fontWeight: 500, marginTop: 22 }}>{p}</div>
            <div style={{ position: 'absolute', top: 10, right: 10, width: 6, height: 6, background: amber, borderRadius: 3 }} />
          </div>
        ))}
        {/* 17th — the gap */}
        <div style={{
          gridColumn: 'span 4',
          border: `2px dashed ${red}`, padding: '18px 20px',
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          background: 'rgba(214,69,69,0.06)',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <div style={{ fontFamily: mono, fontSize: 11, letterSpacing: 1.5, color: red }}>17 ·</div>
            <div style={{ fontFamily: '"Instrument Serif", serif', fontSize: 38, fontStyle: 'italic', color: red }}>
              Flood · Earthquake · Wear-and-tear
            </div>
          </div>
          <div style={{ fontFamily: mono, fontSize: 11, letterSpacing: 2, color: red, textTransform: 'uppercase' }}>NOT INCLUDED</div>
        </div>
      </div>

      <div style={{ marginTop: 32, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ fontSize: 16, maxWidth: 720, opacity: 0.75, lineHeight: 1.4 }}>
          A standard HO-3 policy operates on the <b>"Sudden & Accidental"</b> rule. Gradual damage and big geographic events are purchased separately — or not at all.
        </div>
        <div style={{ border: `1.5px solid ${navy}`, padding: '10px 18px', fontFamily: mono, fontSize: 11, letterSpacing: 2, textTransform: 'uppercase' }}>
          Read full →
        </div>
      </div>
    </div>
  );
}

window.S2_Post1_LinkedIn = S2_Post1_LinkedIn;
