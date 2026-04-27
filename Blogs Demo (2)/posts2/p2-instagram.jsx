// SERIES 2 · Post 2 — Instagram 5-slide carousel (1080×1350)
// Hook: The 10-year-old sofa problem — ACV vs Replacement Cost
// Creative: story-arc carousel with a single object (sofa) tracked across slides

function S2_Slide({ idx, total, bg = '#F4EEE4', fg = '#0B1D2E', accent = '#E8A33D', children }) {
  return (
    <div style={{
      width: 1080, height: 1350, background: bg, color: fg,
      fontFamily: '"Inter", sans-serif',
      padding: 56, boxSizing: 'border-box', position: 'relative', overflow: 'hidden',
      display: 'flex', flexDirection: 'column',
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'ui-monospace, monospace', fontSize: 12, letterSpacing: 2, textTransform: 'uppercase', opacity: 0.55 }}>
        <span>BeyondSure · 07/10 · Payout Math</span>
        <span>{String(idx).padStart(2, '0')} / {String(total).padStart(2, '0')}</span>
      </div>
      {children}
      <div style={{ position: 'absolute', bottom: 36, left: 56, right: 56, display: 'flex', gap: 6 }}>
        {Array.from({ length: total }).map((_, i) => (
          <div key={i} style={{ flex: 1, height: 3, background: i < idx ? accent : 'currentColor', opacity: i < idx ? 1 : 0.18 }} />
        ))}
      </div>
    </div>
  );
}

// Shared sofa SVG, styled per slide
function Sofa({ style = {}, tint = '#E8A33D', faded = false }) {
  return (
    <svg viewBox="0 0 300 140" style={{ filter: faded ? 'grayscale(1)' : 'none', opacity: faded ? 0.4 : 1, ...style }}>
      <rect x="20" y="60" width="260" height="60" rx="10" fill={tint} />
      <rect x="30" y="40" width="240" height="40" rx="8" fill={tint} opacity="0.85" />
      <rect x="10" y="60" width="30" height="60" rx="8" fill={tint} opacity="0.95" />
      <rect x="260" y="60" width="30" height="60" rx="8" fill={tint} opacity="0.95" />
      <rect x="45" y="120" width="10" height="14" fill="#0B1D2E" />
      <rect x="245" y="120" width="10" height="14" fill="#0B1D2E" />
    </svg>
  );
}

function S2_Post2_S1() {
  return (
    <S2_Slide idx={1} total={5} bg="#0B1D2E" fg="#F4EEE4">
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <div style={{ fontFamily: 'ui-monospace, monospace', fontSize: 14, letterSpacing: 2.5, color: '#E8A33D', textTransform: 'uppercase' }}>A cautionary tale in 5 slides</div>
        <h1 style={{ fontFamily: '"Instrument Serif", serif', fontSize: 148, lineHeight: 0.9, fontWeight: 400, letterSpacing: -2.5, margin: '28px 0 0', textWrap: 'balance' }}>
          The <span style={{ fontStyle: 'italic', color: '#E8A33D' }}>10-year-old</span> sofa problem.
        </h1>
        <div style={{ marginTop: 48, display: 'flex', justifyContent: 'center' }}>
          <Sofa style={{ width: 520, height: 240 }} />
        </div>
        <div style={{ fontSize: 22, maxWidth: 680, opacity: 0.75, marginTop: 36, lineHeight: 1.4 }}>
          Same sofa. Same claim. Two completely different cheques. Swipe to see why.
        </div>
      </div>
    </S2_Slide>
  );
}

function S2_Post2_S2() {
  return (
    <S2_Slide idx={2} total={5}>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <div style={{ fontFamily: 'ui-monospace, monospace', fontSize: 13, letterSpacing: 2, opacity: 0.55, textTransform: 'uppercase' }}>The scenario</div>
        <h2 style={{ fontFamily: '"Instrument Serif", serif', fontSize: 86, lineHeight: 0.95, fontWeight: 400, letterSpacing: -1.5, margin: '12px 0 0', textWrap: 'balance' }}>
          You bought a sofa for <span style={{ background: '#E8A33D', padding: '0 10px' }}>₹80,000</span>.
        </h2>
        <div style={{ marginTop: 40, display: 'flex', gap: 40, alignItems: 'center' }}>
          <Sofa style={{ width: 360, height: 170 }} />
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: 'ui-monospace, monospace', fontSize: 11, letterSpacing: 1.5, opacity: 0.6 }}>TIMELINE</div>
            <div style={{ marginTop: 10, height: 4, background: '#0B1D2E', position: 'relative' }}>
              <div style={{ position: 'absolute', left: 0, top: -6, width: 16, height: 16, background: '#E8A33D', borderRadius: 8 }} />
              <div style={{ position: 'absolute', right: 0, top: -6, width: 16, height: 16, background: '#D64545', borderRadius: 8 }} />
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 8, fontFamily: 'ui-monospace, monospace', fontSize: 12 }}>
              <span>2016 · Purchased</span>
              <span>2026 · Fire damages it</span>
            </div>
          </div>
        </div>
        <div style={{ marginTop: 60, fontSize: 32, lineHeight: 1.3, fontFamily: '"Instrument Serif", serif', fontStyle: 'italic', maxWidth: 820 }}>
          Ten years later, a covered fire destroys it. You file a claim. The cheque amount depends on <u>one setting</u> in your policy.
        </div>
      </div>
    </S2_Slide>
  );
}

function S2_Post2_S3() {
  return (
    <S2_Slide idx={3} total={5} bg="#E8A33D" fg="#0B1D2E">
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <div style={{ fontFamily: 'ui-monospace, monospace', fontSize: 13, letterSpacing: 2, textTransform: 'uppercase', opacity: 0.7 }}>Option A · Default on most policies</div>
        <h2 style={{ fontFamily: '"Instrument Serif", serif', fontSize: 110, lineHeight: 0.9, fontWeight: 400, letterSpacing: -2, margin: '18px 0 0' }}>
          Actual Cash Value.
        </h2>
        <div style={{ marginTop: 30, display: 'flex', alignItems: 'center', gap: 36 }}>
          <Sofa style={{ width: 260, height: 120 }} tint="#8A6420" faded />
          <div style={{ fontSize: 20, lineHeight: 1.4, maxWidth: 400 }}>
            Pays replacement cost <b>minus depreciation.</b> A 10-yr-old sofa is worth what a 10-yr-old sofa is worth today.
          </div>
        </div>
        <div style={{ marginTop: 60, padding: 36, background: '#0B1D2E', color: '#F4EEE4' }}>
          <div style={{ fontFamily: 'ui-monospace, monospace', fontSize: 13, letterSpacing: 2, opacity: 0.6 }}>YOUR CHEQUE</div>
          <div style={{ fontFamily: '"Instrument Serif", serif', fontSize: 200, lineHeight: 0.88, fontWeight: 400, letterSpacing: -4, marginTop: 10 }}>
            ₹12,000
          </div>
          <div style={{ fontSize: 18, opacity: 0.7, marginTop: 8 }}>What a used 10-yr-old sofa fetches on OLX. Not a rebuild.</div>
        </div>
      </div>
    </S2_Slide>
  );
}

function S2_Post2_S4() {
  return (
    <S2_Slide idx={4} total={5} bg="#0B1D2E" fg="#F4EEE4">
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <div style={{ fontFamily: 'ui-monospace, monospace', fontSize: 13, letterSpacing: 2, textTransform: 'uppercase', color: '#E8A33D' }}>Option B · The one you should ask for</div>
        <h2 style={{ fontFamily: '"Instrument Serif", serif', fontSize: 110, lineHeight: 0.9, fontWeight: 400, letterSpacing: -2, margin: '18px 0 0' }}>
          Replacement Cost.
        </h2>
        <div style={{ marginTop: 30, display: 'flex', alignItems: 'center', gap: 36 }}>
          <Sofa style={{ width: 260, height: 120 }} tint="#E8A33D" />
          <div style={{ fontSize: 20, lineHeight: 1.4, maxWidth: 400, opacity: 0.9 }}>
            Pays to buy a <b>brand-new equivalent</b> at today's showroom price. No depreciation penalty.
          </div>
        </div>
        <div style={{ marginTop: 60, padding: 36, background: '#E8A33D', color: '#0B1D2E' }}>
          <div style={{ fontFamily: 'ui-monospace, monospace', fontSize: 13, letterSpacing: 2, opacity: 0.7 }}>YOUR CHEQUE</div>
          <div style={{ fontFamily: '"Instrument Serif", serif', fontSize: 200, lineHeight: 0.88, fontWeight: 400, letterSpacing: -4, marginTop: 10 }}>
            ₹95,000
          </div>
          <div style={{ fontSize: 18, marginTop: 8 }}>Enough to walk into a showroom and buy the current model.</div>
        </div>
      </div>
    </S2_Slide>
  );
}

function S2_Post2_S5() {
  return (
    <S2_Slide idx={5} total={5}>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <div style={{ fontFamily: 'ui-monospace, monospace', fontSize: 14, letterSpacing: 2.5, color: '#D64545', textTransform: 'uppercase' }}>The gap</div>
        <div style={{ fontFamily: '"Instrument Serif", serif', fontSize: 260, lineHeight: 0.85, fontWeight: 400, letterSpacing: -5, marginTop: 14 }}>
          8×
        </div>
        <div style={{ fontSize: 28, maxWidth: 800, lineHeight: 1.35, marginTop: 10 }}>
          Same policy. Same claim. The <b>payout language</b> moved ₹83,000 between your bank and the insurer's.
        </div>

        <div style={{ marginTop: 48, padding: 28, border: `2px solid #0B1D2E` }}>
          <div style={{ fontFamily: 'ui-monospace, monospace', fontSize: 12, letterSpacing: 2, opacity: 0.6, textTransform: 'uppercase', marginBottom: 10 }}>Ask your agent</div>
          <div style={{ fontFamily: '"Instrument Serif", serif', fontSize: 42, fontStyle: 'italic', lineHeight: 1.15 }}>
            "Is my contents coverage written on Actual Cash Value or Replacement Cost?"
          </div>
          <div style={{ marginTop: 14, fontSize: 16, opacity: 0.7 }}>If they say "ACV" — you're significantly underinsured. Fix it before the claim, not after.</div>
        </div>

        <div style={{ marginTop: 'auto', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', paddingBottom: 40 }}>
          <div style={{ fontSize: 16, opacity: 0.6, maxWidth: 560 }}>Save this. Read your policy's Dec Page tonight.</div>
          <div style={{ fontFamily: 'ui-monospace, monospace', fontSize: 12, letterSpacing: 2, textTransform: 'uppercase', border: '1.5px solid #0B1D2E', padding: '10px 16px' }}>
            Follow @beyondsure →
          </div>
        </div>
      </div>
    </S2_Slide>
  );
}

window.S2_Post2_S1 = S2_Post2_S1;
window.S2_Post2_S2 = S2_Post2_S2;
window.S2_Post2_S3 = S2_Post2_S3;
window.S2_Post2_S4 = S2_Post2_S4;
window.S2_Post2_S5 = S2_Post2_S5;
