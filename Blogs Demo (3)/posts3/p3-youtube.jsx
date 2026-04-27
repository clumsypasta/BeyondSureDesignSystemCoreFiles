// SERIES 3 · Post 3 — YouTube (1280×720)
// Hook: Cashless vs Reimbursement — "It's all the same money" (it's not)
function S3_Post3_YouTube() {
  const navy = '#0B1D2E', cream = '#F4EEE4', amber = '#E8A33D', red = '#D64545', green = '#3F7D5A';
  const mono = 'ui-monospace, "JetBrains Mono", monospace';
  return (
    <div style={{ width: 1280, height: 720, background: cream, color: navy,
      fontFamily: 'Inter, sans-serif', position: 'relative', overflow: 'hidden', display: 'flex' }}>
      {/* LEFT title */}
      <div style={{ flex: 1.2, padding: '56px 36px 56px 56px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <div style={{ alignSelf: 'flex-start', background: red, color: cream, padding: '6px 14px',
          fontFamily: mono, fontSize: 13, letterSpacing: 2, textTransform: 'uppercase', marginBottom: 18 }}>
          THE "SAME MONEY" TRAP
        </div>
        <h1 style={{ fontFamily: '"Instrument Serif", serif', fontSize: 104, lineHeight: 0.88,
          fontWeight: 400, letterSpacing: -2, margin: 0 }}>
          <span style={{ color: green }}>Cashless.</span><br/>
          <span style={{ color: red }}>Reimbursed.</span><br/>
          <span style={{ fontStyle: 'italic' }}>Not the same.</span>
        </h1>
        <div style={{ marginTop: 20, fontSize: 19, lineHeight: 1.4, maxWidth: 520, opacity: 0.8 }}>
          Why the payment method you pick at claim time changes how much you actually get back.
        </div>
      </div>
      {/* RIGHT — comparison block */}
      <div style={{ flex: 1, background: navy, color: cream, padding: 36, display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div style={{ fontFamily: mono, fontSize: 11, letterSpacing: 2, color: amber, textTransform: 'uppercase' }}>
          Same repair · ₹1,00,000 bill
        </div>
        <div style={{ border: `1.5px solid ${green}`, padding: 18 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
            <div style={{ fontSize: 20, fontWeight: 600 }}>Cashless</div>
            <div style={{ fontFamily: mono, fontSize: 10, letterSpacing: 1.5, color: green }}>NETWORK GARAGE</div>
          </div>
          <div style={{ fontFamily: '"Instrument Serif", serif', fontSize: 56, lineHeight: 1, marginTop: 6, color: green }}>
            ~₹92,000
          </div>
          <div style={{ fontSize: 13, opacity: 0.75, marginTop: 4, lineHeight: 1.4 }}>Pre-agreed rates. Insurer pays the garage directly.</div>
        </div>
        <div style={{ border: `1.5px solid ${red}`, padding: 18 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
            <div style={{ fontSize: 20, fontWeight: 600 }}>Reimbursement</div>
            <div style={{ fontFamily: mono, fontSize: 10, letterSpacing: 1.5, color: red }}>NON-NETWORK</div>
          </div>
          <div style={{ fontFamily: '"Instrument Serif", serif', fontSize: 56, lineHeight: 1, marginTop: 6, color: red }}>
            ~₹68,000
          </div>
          <div style={{ fontSize: 13, opacity: 0.75, marginTop: 4, lineHeight: 1.4 }}>Every line audited. You front the cash. You chase the paperwork.</div>
        </div>
        <div style={{ marginTop: 'auto', display: 'flex', justifyContent: 'space-between', fontFamily: mono, fontSize: 11, letterSpacing: 1.5 }}>
          <span style={{ opacity: 0.6 }}>EP. 12 · 7 MIN</span>
          <span style={{ border: `1px solid ${amber}`, color: amber, padding: '4px 10px' }}>WATCH ▸</span>
        </div>
      </div>
      <div style={{ position: 'absolute', top: 18, left: 56, right: 56, display: 'flex', justifyContent: 'space-between', fontFamily: mono, fontSize: 12, letterSpacing: 2, textTransform: 'uppercase', color: navy, opacity: 0.75 }}>
        <span>BEYONDSURE · THE RISK DESK</span>
        <span>S03 · E12</span>
      </div>
      <div style={{ position: 'absolute', bottom: 18, right: 18, background: 'rgba(0,0,0,0.85)', color: cream, padding: '4px 8px', fontSize: 14, fontFamily: mono, borderRadius: 3 }}>7:18</div>
    </div>
  );
}
window.S3_Post3_YouTube = S3_Post3_YouTube;
