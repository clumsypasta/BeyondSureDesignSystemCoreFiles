// SERIES 2 · Post 4 — X/Twitter (1600×900)
// Hook: The deductible swap — most people get it backwards
// Creative: side-by-side comparator with a flipped-arrow "correction" graphic

function S2_Post4_Twitter() {
  const navy = '#0B1D2E';
  const cream = '#F4EEE4';
  const amber = '#E8A33D';
  const red = '#D64545';
  const green = '#3F7D5A';
  const mono = 'ui-monospace, "JetBrains Mono", monospace';

  const Bar = ({ v, max, fill, label, right }) => (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontFamily: mono, fontSize: 12, letterSpacing: 1.2 }}>
      <span style={{ width: 90, textAlign: 'right', opacity: 0.7 }}>{label}</span>
      <div style={{ flex: 1, height: 22, background: 'rgba(11,29,46,0.08)', position: 'relative' }}>
        <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: `${(v / max) * 100}%`, background: fill }} />
      </div>
      <span style={{ width: 70, textAlign: 'left' }}>{right}</span>
    </div>
  );

  return (
    <div style={{
      width: 1600, height: 900, background: cream, color: navy,
      fontFamily: '"Inter", sans-serif',
      padding: 56, boxSizing: 'border-box', position: 'relative', overflow: 'hidden',
      display: 'flex', flexDirection: 'column',
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: mono, fontSize: 12, letterSpacing: 2, textTransform: 'uppercase' }}>
        <span>BeyondSure · Risk Memo Nº 09</span>
        <span style={{ opacity: 0.6 }}>AUTO · THE DEDUCTIBLE SWAP</span>
      </div>
      <div style={{ height: 1, background: navy, marginTop: 12, opacity: 0.15 }} />

      <div style={{ marginTop: 26, display: 'grid', gridTemplateColumns: '1.35fr 1fr', gap: 48 }}>
        <h1 style={{
          fontFamily: '"Instrument Serif", serif', fontSize: 84, lineHeight: 0.95,
          fontWeight: 400, letterSpacing: -1.5, margin: 0, textWrap: 'balance',
        }}>
          Your deductibles are <span style={{ fontStyle: 'italic', background: amber, padding: '0 10px' }}>backwards</span>.
        </h1>
        <div style={{ fontSize: 17, lineHeight: 1.5, alignSelf: 'end', opacity: 0.8 }}>
          A deductible is what you pay before the insurer pays. Higher deductible → lower premium. Most people set them the same. <b>They shouldn't.</b>
        </div>
      </div>

      {/* Comparator */}
      <div style={{ flex: 1, marginTop: 28, display: 'grid', gridTemplateColumns: '1fr 80px 1fr', gap: 20 }}>
        {/* LEFT · Collision */}
        <div style={{ border: `1.5px solid ${navy}`, padding: 28, background: '#fff', display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
            <div style={{ fontFamily: mono, fontSize: 12, letterSpacing: 2, opacity: 0.6, textTransform: 'uppercase' }}>Collision</div>
            <div style={{ fontFamily: mono, fontSize: 11, letterSpacing: 1.5, color: red }}>HIGH FREQUENCY</div>
          </div>
          <div style={{ fontFamily: '"Instrument Serif", serif', fontSize: 52, lineHeight: 1, fontStyle: 'italic', marginTop: 8 }}>
            You vs. a pothole, a scooter, a pillar.
          </div>
          <div style={{ marginTop: 22, padding: 18, background: navy, color: cream }}>
            <div style={{ fontFamily: mono, fontSize: 11, letterSpacing: 2, color: amber }}>CARRY A HIGH DEDUCTIBLE</div>
            <div style={{ fontFamily: '"Instrument Serif", serif', fontSize: 72, lineHeight: 0.95, marginTop: 6 }}>₹25,000</div>
            <div style={{ fontSize: 14, opacity: 0.75, marginTop: 6, lineHeight: 1.4 }}>You'll file more often. Lower premium saves you more than the occasional higher out-of-pocket.</div>
          </div>
          <div style={{ marginTop: 18 }}>
            <Bar label="Premium" v={55} max={100} fill={green} right="−₹" />
            <div style={{ height: 6 }} />
            <Bar label="You pay" v={72} max={100} fill={red} right="₹₹₹" />
          </div>
        </div>

        {/* CENTER — the swap glyph */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 14 }}>
          <div style={{ fontFamily: mono, fontSize: 11, letterSpacing: 2, opacity: 0.55, textTransform: 'uppercase' }}>SWAP</div>
          <svg width="60" height="100" viewBox="0 0 60 100" fill="none" stroke={navy} strokeWidth="2">
            <path d="M15 15 C 45 15, 45 50, 15 50" strokeLinecap="round" />
            <polygon points="10,45 20,45 15,55" fill={navy} />
            <path d="M45 55 C 15 55, 15 85, 45 85" strokeLinecap="round" />
            <polygon points="40,80 50,80 45,90" fill={navy} />
          </svg>
          <div style={{ fontFamily: '"Instrument Serif", serif', fontSize: 28, fontStyle: 'italic', opacity: 0.7 }}>not equal</div>
        </div>

        {/* RIGHT · Comprehensive */}
        <div style={{ border: `1.5px solid ${navy}`, padding: 28, background: '#fff', display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
            <div style={{ fontFamily: mono, fontSize: 12, letterSpacing: 2, opacity: 0.6, textTransform: 'uppercase' }}>Comprehensive</div>
            <div style={{ fontFamily: mono, fontSize: 11, letterSpacing: 1.5, color: green }}>LOW FREQUENCY</div>
          </div>
          <div style={{ fontFamily: '"Instrument Serif", serif', fontSize: 52, lineHeight: 1, fontStyle: 'italic', marginTop: 8 }}>
            Theft, monkey, fallen tree, floodwater.
          </div>
          <div style={{ marginTop: 22, padding: 18, background: amber, color: navy }}>
            <div style={{ fontFamily: mono, fontSize: 11, letterSpacing: 2 }}>CARRY A LOW DEDUCTIBLE</div>
            <div style={{ fontFamily: '"Instrument Serif", serif', fontSize: 72, lineHeight: 0.95, marginTop: 6 }}>₹5,000</div>
            <div style={{ fontSize: 14, marginTop: 6, lineHeight: 1.4 }}>Rare events are expensive. When they hit, you don't want a big bill between you and the payout.</div>
          </div>
          <div style={{ marginTop: 18 }}>
            <Bar label="Premium" v={62} max={100} fill={red} right="+₹" />
            <div style={{ height: 6 }} />
            <Bar label="You pay" v={18} max={100} fill={green} right="₹" />
          </div>
        </div>
      </div>

      <div style={{ marginTop: 18, display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontFamily: mono, fontSize: 12, letterSpacing: 1.5 }}>
        <span>🧵 4/5 · Pin this. Call your agent. Swap them.</span>
        <span style={{ opacity: 0.6 }}>@BEYONDSURE</span>
      </div>
    </div>
  );
}

window.S2_Post4_Twitter = S2_Post4_Twitter;
