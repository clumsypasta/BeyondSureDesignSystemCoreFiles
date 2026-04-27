// SERIES 3 · Post 2 — Instagram carousel (1080×1350) · 5 slides
// Hook: ₹200 claim → ₹1,00,000+ lifetime cost (NCB math)
function S3_IG({ idx, total, bg = '#F4EEE4', fg = '#0B1D2E', accent = '#E8A33D', children }) {
  return (
    <div style={{ width: 1080, height: 1350, background: bg, color: fg, fontFamily: 'Inter, sans-serif',
      padding: 56, boxSizing: 'border-box', position: 'relative', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'ui-monospace, monospace', fontSize: 12, letterSpacing: 2, textTransform: 'uppercase', opacity: 0.55 }}>
        <span>BeyondSure · Misconception 02</span>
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

function S3_Post2_S1() {
  return (
    <S3_IG idx={1} total={5} bg="#0B1D2E" fg="#F4EEE4">
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <div style={{ fontFamily: 'ui-monospace, monospace', fontSize: 14, letterSpacing: 2.5, color: '#E8A33D', textTransform: 'uppercase' }}>
          A ₹200 mistake in 5 slides
        </div>
        <h1 style={{ fontFamily: '"Instrument Serif", serif', fontSize: 160, lineHeight: 0.86, fontWeight: 400, letterSpacing: -3, margin: '24px 0 0' }}>
          You "won"<br/>the claim.<br/><span style={{ fontStyle: 'italic', color: '#E8A33D' }}>You lost</span><br/>the math.
        </h1>
        <div style={{ fontSize: 22, opacity: 0.75, marginTop: 32, maxWidth: 700, lineHeight: 1.4 }}>
          The small-claim trap every Indian car owner falls into. Swipe →
        </div>
      </div>
    </S3_IG>
  );
}

function S3_Post2_S2() {
  return (
    <S3_IG idx={2} total={5}>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <div style={{ fontFamily: 'ui-monospace, monospace', fontSize: 13, letterSpacing: 2, opacity: 0.55, textTransform: 'uppercase' }}>The scenario</div>
        <h2 style={{ fontFamily: '"Instrument Serif", serif', fontSize: 84, lineHeight: 0.95, fontWeight: 400, letterSpacing: -1.5, margin: '10px 0 0', textWrap: 'balance' }}>
          A parking-lot scratch. Quote: <span style={{ background: '#E8A33D', padding: '0 10px' }}>₹8,000.</span>
        </h2>
        <div style={{ marginTop: 40, padding: 28, border: `1.5px solid #0B1D2E` }}>
          <div style={{ fontFamily: 'ui-monospace, monospace', fontSize: 11, letterSpacing: 1.5, opacity: 0.6 }}>YOUR CURRENT POLICY</div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginTop: 16 }}>
            <div>
              <div style={{ fontFamily: '"Instrument Serif", serif', fontSize: 52, lineHeight: 1 }}>₹22,000</div>
              <div style={{ fontSize: 14, opacity: 0.7, marginTop: 4 }}>Annual premium</div>
            </div>
            <div>
              <div style={{ fontFamily: '"Instrument Serif", serif', fontSize: 52, lineHeight: 1, color: '#3F7D5A' }}>50%</div>
              <div style={{ fontSize: 14, opacity: 0.7, marginTop: 4 }}>No-Claim Bonus · earned over 5 years</div>
            </div>
          </div>
        </div>
        <div style={{ marginTop: 50, fontFamily: '"Instrument Serif", serif', fontSize: 40, lineHeight: 1.15, fontStyle: 'italic', maxWidth: 860 }}>
          "It's a small claim, I'll just file it. What's the harm?"
        </div>
      </div>
    </S3_IG>
  );
}

function S3_Post2_S3() {
  return (
    <S3_IG idx={3} total={5} bg="#D64545" fg="#F4EEE4">
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <div style={{ fontFamily: 'ui-monospace, monospace', fontSize: 14, letterSpacing: 2.5, textTransform: 'uppercase', opacity: 0.8 }}>
          The moment you click "File Claim"
        </div>
        <h2 style={{ fontFamily: '"Instrument Serif", serif', fontSize: 140, lineHeight: 0.88, fontWeight: 400, letterSpacing: -2.5, margin: '18px 0 0' }}>
          NCB <span style={{ fontStyle: 'italic' }}>resets</span> to <span style={{ background: '#0B1D2E', padding: '0 16px' }}>0%</span>
        </h2>
        {/* NCB ladder */}
        <div style={{ marginTop: 44, display: 'flex', alignItems: 'flex-end', gap: 10, height: 160 }}>
          {[{l: 'Y1', v: 20}, {l: 'Y2', v: 25}, {l: 'Y3', v: 35}, {l: 'Y4', v: 45}, {l: 'Y5', v: 50}, {l: 'NOW', v: 2}].map((x, i, a) => (
            <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
              <div style={{ fontFamily: 'ui-monospace, monospace', fontSize: 14, fontWeight: 600 }}>{x.v}%</div>
              <div style={{ width: '100%', height: `${x.v * 2.2}px`, background: i === a.length - 1 ? '#0B1D2E' : '#F4EEE4', opacity: i === a.length - 1 ? 1 : 0.85 }} />
              <div style={{ fontFamily: 'ui-monospace, monospace', fontSize: 12, opacity: 0.75 }}>{x.l}</div>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 40, fontSize: 22, lineHeight: 1.4, maxWidth: 860 }}>
          Five years of discipline, undone by one scratch. The insurer's algorithm doesn't see <i>history</i> — it sees a <i>new liability</i>.
        </div>
      </div>
    </S3_IG>
  );
}

function S3_Post2_S4() {
  return (
    <S3_IG idx={4} total={5}>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <div style={{ fontFamily: 'ui-monospace, monospace', fontSize: 13, letterSpacing: 2, opacity: 0.55, textTransform: 'uppercase' }}>The real cost · next 3 renewals</div>
        <div style={{ marginTop: 18, border: `1.5px solid #0B1D2E` }}>
          {[
            ['This year · the claim', '₹8,000 repair', '+ ₹0'],
            ['Renewal Y+1 · NCB 0%', 'Premium: ₹44,000', '+ ₹22,000'],
            ['Renewal Y+2 · NCB 20%', 'Premium: ₹35,200', '+ ₹13,200'],
            ['Renewal Y+3 · NCB 25%', 'Premium: ₹33,000', '+ ₹11,000'],
          ].map(([a, b, c], i) => (
            <div key={i} style={{ display: 'grid', gridTemplateColumns: '1.3fr 1fr 0.8fr', padding: '18px 22px',
              borderTop: i ? '1px solid rgba(11,29,46,0.15)' : 'none',
              background: i === 0 ? '#F4EEE4' : (i < 3 ? 'rgba(214,69,69,0.06)' : 'rgba(214,69,69,0.12)') }}>
              <div style={{ fontSize: 16, fontWeight: 500 }}>{a}</div>
              <div style={{ fontSize: 16, fontFamily: 'ui-monospace, monospace' }}>{b}</div>
              <div style={{ fontSize: 16, fontFamily: 'ui-monospace, monospace', fontWeight: 600, color: i === 0 ? 'inherit' : '#D64545', textAlign: 'right' }}>{c}</div>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 30, padding: 28, background: '#0B1D2E', color: '#F4EEE4' }}>
          <div style={{ fontFamily: 'ui-monospace, monospace', fontSize: 11, letterSpacing: 2, color: '#E8A33D', textTransform: 'uppercase' }}>Lifetime overflow</div>
          <div style={{ fontFamily: '"Instrument Serif", serif', fontSize: 140, lineHeight: 0.9, letterSpacing: -3, marginTop: 6 }}>
            ₹46,200<span style={{ fontSize: 56, verticalAlign: 'top' }}>+</span>
          </div>
          <div style={{ fontSize: 16, opacity: 0.75, marginTop: 6 }}>Paid to the insurer — to recover an ₹8,000 scratch.</div>
        </div>
      </div>
    </S3_IG>
  );
}

function S3_Post2_S5() {
  return (
    <S3_IG idx={5} total={5} bg="#E8A33D" fg="#0B1D2E">
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <div style={{ fontFamily: 'ui-monospace, monospace', fontSize: 13, letterSpacing: 2.5, textTransform: 'uppercase', opacity: 0.7 }}>The rule</div>
        <h2 style={{ fontFamily: '"Instrument Serif", serif', fontSize: 74, lineHeight: 1, fontWeight: 400, letterSpacing: -1.5, margin: '14px 0 0' }}>
          Don't spend a 50% discount<br/>on a <span style={{ fontStyle: 'italic' }}>5% repair</span>.
        </h2>
        <div style={{ marginTop: 36, padding: 28, border: `2px solid #0B1D2E`, background: '#F4EEE4' }}>
          <div style={{ fontFamily: 'ui-monospace, monospace', fontSize: 12, letterSpacing: 2, opacity: 0.6, textTransform: 'uppercase' }}>Before you file, ask:</div>
          <div style={{ fontFamily: '"Instrument Serif", serif', fontSize: 38, fontStyle: 'italic', lineHeight: 1.2, marginTop: 10 }}>
            "Is the repair cost smaller than my projected premium jump over the next 3 years?"
          </div>
          <div style={{ marginTop: 12, fontSize: 16, opacity: 0.75 }}>
            If yes → pay out of pocket. Your NCB is worth more than a quick refund.
          </div>
        </div>
        <div style={{ marginTop: 'auto', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', paddingBottom: 30 }}>
          <div style={{ fontSize: 16, opacity: 0.7, maxWidth: 540 }}>Save this. Next dent — do the math first.</div>
          <div style={{ fontFamily: 'ui-monospace, monospace', fontSize: 12, letterSpacing: 2, border: '1.5px solid #0B1D2E', padding: '10px 16px', textTransform: 'uppercase' }}>Follow @beyondsure →</div>
        </div>
      </div>
    </S3_IG>
  );
}

Object.assign(window, { S3_Post2_S1, S3_Post2_S2, S3_Post2_S3, S3_Post2_S4, S3_Post2_S5 });
