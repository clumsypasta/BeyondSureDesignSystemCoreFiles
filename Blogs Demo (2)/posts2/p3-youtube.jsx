// SERIES 2 · Post 3 — YouTube thumbnail (1280×720)
// Hook: "Six months of a slow leak = zero rupees from your insurer."
// Creative: split-screen, before/after, dripping pipe + shock stat

function S2_Post3_YouTube() {
  const navy = '#0B1D2E';
  const cream = '#F4EEE4';
  const amber = '#E8A33D';
  const red = '#D64545';
  const mono = 'ui-monospace, "JetBrains Mono", monospace';

  return (
    <div style={{
      width: 1280, height: 720, background: cream, color: navy,
      fontFamily: '"Inter", sans-serif',
      position: 'relative', overflow: 'hidden',
      display: 'flex',
    }}>
      {/* LEFT — the story */}
      <div style={{ flex: 1.15, padding: '56px 40px 56px 56px', display: 'flex', flexDirection: 'column', justifyContent: 'center', position: 'relative' }}>
        <div style={{
          display: 'inline-flex', alignSelf: 'flex-start', alignItems: 'center', gap: 10,
          background: red, color: cream, padding: '6px 14px',
          fontFamily: mono, fontSize: 13, letterSpacing: 2, textTransform: 'uppercase', marginBottom: 20,
        }}>
          <span style={{ width: 8, height: 8, background: cream, borderRadius: 4 }} /> Claim denied
        </div>

        <h1 style={{
          fontFamily: '"Instrument Serif", serif', fontSize: 108, lineHeight: 0.88,
          fontWeight: 400, letterSpacing: -2, margin: 0, textWrap: 'balance',
        }}>
          Six months. <span style={{ fontStyle: 'italic', color: red }}>Zero</span> rupees.
        </h1>
        <div style={{ marginTop: 22, fontSize: 20, lineHeight: 1.4, maxWidth: 540, opacity: 0.8 }}>
          The one clause in your policy that turns a ceiling leak into <b>your</b> problem — not the insurer's.
        </div>

        {/* timeline ticker */}
        <div style={{ marginTop: 40, display: 'flex', alignItems: 'center', gap: 0, border: `1.5px solid ${navy}` }}>
          {[
            { m: 'M1', t: 'Drip starts', tone: 'ok' },
            { m: 'M3', t: 'Stain spreads', tone: 'warn' },
            { m: 'M6', t: 'Rot + mold', tone: 'bad' },
            { m: 'CLAIM', t: 'DENIED', tone: 'red' },
          ].map((x, i, a) => (
            <div key={i} style={{
              flex: 1, padding: '12px 14px',
              background: x.tone === 'red' ? red : 'transparent',
              color: x.tone === 'red' ? cream : navy,
              borderRight: i < a.length - 1 ? `1.5px solid ${navy}` : 'none',
            }}>
              <div style={{ fontFamily: mono, fontSize: 10, letterSpacing: 1.5, opacity: 0.7 }}>{x.m}</div>
              <div style={{ fontSize: 14, fontWeight: 600, marginTop: 4 }}>{x.t}</div>
            </div>
          ))}
        </div>
      </div>

      {/* RIGHT — the rule */}
      <div style={{ flex: 0.85, background: navy, color: cream, padding: '56px 48px', position: 'relative', overflow: 'hidden' }}>
        <div style={{ fontFamily: mono, fontSize: 11, letterSpacing: 2.5, color: amber, textTransform: 'uppercase' }}>
          The clause they count on you not reading
        </div>
        <div style={{ marginTop: 24, fontFamily: '"Instrument Serif", serif', fontSize: 72, lineHeight: 0.95, fontStyle: 'italic', letterSpacing: -1 }}>
          "Sudden<br/>&amp; Accidental"
        </div>
        <div style={{ marginTop: 24, height: 1, background: 'rgba(244,238,228,0.25)' }} />
        <div style={{ marginTop: 20, fontSize: 16, lineHeight: 1.5, opacity: 0.88 }}>
          Insurance is <b>not</b> a maintenance contract. A slow leak = gradual damage. The policy only pays when the loss is <b>abrupt</b> — a burst, a crash, a fire.
        </div>

        {/* drip visual */}
        <div style={{ position: 'absolute', right: -40, bottom: -30, width: 260, height: 260, opacity: 0.18 }}>
          <svg viewBox="0 0 260 260" fill={amber}>
            <circle cx="130" cy="50" r="14" />
            <circle cx="130" cy="95" r="11" opacity="0.85" />
            <circle cx="130" cy="135" r="9" opacity="0.7" />
            <circle cx="130" cy="170" r="7" opacity="0.55" />
            <circle cx="130" cy="200" r="5" opacity="0.4" />
          </svg>
        </div>

        <div style={{ marginTop: 'auto', position: 'absolute', left: 48, right: 48, bottom: 32, display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontFamily: mono, fontSize: 11, letterSpacing: 1.5 }}>
          <span style={{ opacity: 0.6 }}>EP. 07 · 6 MIN</span>
          <span style={{ border: `1px solid ${amber}`, color: amber, padding: '4px 10px' }}>WATCH ▸</span>
        </div>
      </div>

      {/* Top channel band */}
      <div style={{ position: 'absolute', top: 18, left: 56, right: 56, display: 'flex', justifyContent: 'space-between', fontFamily: mono, fontSize: 12, letterSpacing: 2, textTransform: 'uppercase', color: navy, opacity: 0.75 }}>
        <span>BEYONDSURE · THE RISK DESK</span>
        <span>S02 · E07</span>
      </div>

      {/* Duration chip */}
      <div style={{ position: 'absolute', bottom: 18, right: 18, background: 'rgba(0,0,0,0.85)', color: cream, padding: '4px 8px', fontSize: 14, fontFamily: mono, borderRadius: 3 }}>6:42</div>
    </div>
  );
}

window.S2_Post3_YouTube = S2_Post3_YouTube;
