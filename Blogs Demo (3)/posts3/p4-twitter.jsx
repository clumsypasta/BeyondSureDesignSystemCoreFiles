// SERIES 3 · Post 4 — X/Twitter (1600×900)
// Hook: "Old car? Third-Party is enough" — it isn't. Loss affordability matrix.
function S3_Post4_Twitter() {
  const navy = '#0B1D2E', cream = '#F4EEE4', amber = '#E8A33D', red = '#D64545', green = '#3F7D5A';
  const mono = 'ui-monospace, "JetBrains Mono", monospace';
  return (
    <div style={{ width: 1600, height: 900, background: cream, color: navy,
      fontFamily: 'Inter, sans-serif', padding: 56, boxSizing: 'border-box',
      position: 'relative', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: mono, fontSize: 12, letterSpacing: 2, textTransform: 'uppercase' }}>
        <span>BeyondSure · Misconception 04 / 05</span>
        <span style={{ opacity: 0.6 }}>OWN DAMAGE · LOSS AFFORDABILITY</span>
      </div>
      <div style={{ height: 1, background: navy, marginTop: 12, opacity: 0.15 }} />

      <div style={{ marginTop: 24, display: 'grid', gridTemplateColumns: '1.3fr 1fr', gap: 40 }}>
        <h1 style={{ fontFamily: '"Instrument Serif", serif', fontSize: 82, lineHeight: 0.95, fontWeight: 400, letterSpacing: -1.5, margin: 0, textWrap: 'balance' }}>
          "My car is old. Third-Party <span style={{ fontStyle: 'italic', background: amber, padding: '0 10px' }}>is enough</span>."
        </h1>
        <div style={{ fontSize: 17, lineHeight: 1.5, alignSelf: 'end', opacity: 0.8, maxWidth: 460 }}>
          Age is a number. <b>Utility is the reality.</b> If losing the car tomorrow means you lose your commute — TP alone is a poor strategy.
        </div>
      </div>

      {/* Matrix */}
      <div style={{ flex: 1, marginTop: 32, display: 'grid', gridTemplateColumns: '200px 1fr 1fr', gridTemplateRows: 'auto 1fr 1fr', gap: 0, border: `1.5px solid ${navy}` }}>
        <div style={{ padding: 16, background: navy, color: cream, fontFamily: mono, fontSize: 11, letterSpacing: 1.5, textTransform: 'uppercase', display: 'flex', alignItems: 'center' }}>
          LOSS AFFORDABILITY →
        </div>
        <div style={{ padding: 16, background: navy, color: cream, fontFamily: mono, fontSize: 12, letterSpacing: 1.5, textTransform: 'uppercase', borderLeft: `1px solid rgba(244,238,228,0.15)` }}>
          Losing it = minor inconvenience
        </div>
        <div style={{ padding: 16, background: navy, color: cream, fontFamily: mono, fontSize: 12, letterSpacing: 1.5, textTransform: 'uppercase', borderLeft: `1px solid rgba(244,238,228,0.15)` }}>
          Losing it = financial crisis
        </div>

        <div style={{ padding: 18, borderTop: `1px solid rgba(11,29,46,0.15)`, fontFamily: mono, fontSize: 12, letterSpacing: 1.5, textTransform: 'uppercase' }}>
          CAR IS OLD<br/><span style={{ opacity: 0.6 }}>(&gt; 7 YRS)</span>
        </div>
        <Cell tone={green} label="TP is fine" body="You have a backup vehicle or easy public transport. A total loss = inconvenience." />
        <Cell tone={red} label="You need OD" body="₹35L to replace. No other commute. TP leaves you stranded and broke." />

        <div style={{ padding: 18, borderTop: `1px solid rgba(11,29,46,0.15)`, fontFamily: mono, fontSize: 12, letterSpacing: 1.5, textTransform: 'uppercase' }}>
          CAR IS NEW<br/><span style={{ opacity: 0.6 }}>(&lt; 5 YRS)</span>
        </div>
        <Cell tone={amber} label="OD + NCB" body="Protect the asset, but keep deductibles high. Don't file small claims." />
        <Cell tone={amber} label="Full OD + Zero-Dep" body="Add Zero Depreciation. Claim only for total losses. Optimize lifetime cost." />
      </div>

      <div style={{ marginTop: 18, display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontFamily: mono, fontSize: 12, letterSpacing: 1.5 }}>
        <span>🧵 4/5 · Ask: "If this car disappeared tomorrow, is it a speed-bump or a crisis?"</span>
        <span style={{ opacity: 0.6 }}>@BEYONDSURE</span>
      </div>
    </div>
  );
}
function Cell({ tone, label, body }) {
  return (
    <div style={{ padding: 18, borderLeft: '1px solid rgba(11,29,46,0.15)', borderTop: '1px solid rgba(11,29,46,0.15)', display: 'flex', flexDirection: 'column', gap: 8 }}>
      <div style={{ alignSelf: 'flex-start', background: tone, color: tone === '#E8A33D' ? '#0B1D2E' : '#F4EEE4', fontFamily: 'ui-monospace, monospace', fontSize: 11, letterSpacing: 1.5, padding: '4px 10px', textTransform: 'uppercase' }}>{label}</div>
      <div style={{ fontSize: 15, lineHeight: 1.4 }}>{body}</div>
    </div>
  );
}
window.S3_Post4_Twitter = S3_Post4_Twitter;
