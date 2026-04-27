// Post 2 — Instagram carousel (1080×1350 portrait), 4 slides
// Topic: Texting while driving = 100-yard blindfold
// Format: Scroll-stopping carousel, visual metaphor

function Post2_IGSlide({ slideNum, total, children, bg = '#F4EEE4', fg = '#0B1D2E', accent = '#E8A33D' }) {
  return (
    <div style={{
      width: 1080, height: 1350, background: bg, color: fg,
      fontFamily: '"Söhne", "Inter", -apple-system, sans-serif',
      position: 'relative', overflow: 'hidden',
      padding: 64, boxSizing: 'border-box',
      display: 'flex', flexDirection: 'column',
    }}>
      {/* Top meta */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontFamily: 'ui-monospace, monospace', fontSize: 12, letterSpacing: 2, textTransform: 'uppercase', opacity: 0.6 }}>
        <span>BeyondSure · 02/05</span>
        <span>{slideNum} / {total}</span>
      </div>
      {children}
      {/* Bottom progress */}
      <div style={{ position: 'absolute', bottom: 40, left: 64, right: 64, display: 'flex', gap: 6 }}>
        {Array.from({ length: total }).map((_, i) => (
          <div key={i} style={{
            flex: 1, height: 3,
            background: i < slideNum ? accent : 'currentColor',
            opacity: i < slideNum ? 1 : 0.2,
          }} />
        ))}
      </div>
    </div>
  );
}

function Post2_Slide1() {
  return (
    <Post2_IGSlide slideNum={1} total={4} bg="#0B1D2E" fg="#F4EEE4">
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <div style={{ fontFamily: 'ui-monospace, monospace', fontSize: 14, letterSpacing: 2, color: '#E8A33D', textTransform: 'uppercase', marginBottom: 24 }}>
          Counter-intuitive #02
        </div>
        <h1 style={{
          fontFamily: '"Instrument Serif", serif', fontSize: 132, lineHeight: 0.92,
          fontWeight: 400, letterSpacing: -2, margin: 0, textWrap: 'balance',
        }}>
          You can drive<br/>an entire cricket<br/>pitch <span style={{ fontStyle: 'italic', color: '#E8A33D' }}>blindfolded.</span>
        </h1>
        <div style={{ marginTop: 40, fontSize: 22, opacity: 0.7, maxWidth: 620, lineHeight: 1.4 }}>
          You've probably done it on the way to work. Swipe →
        </div>
      </div>
    </Post2_IGSlide>
  );
}

function Post2_Slide2() {
  return (
    <Post2_IGSlide slideNum={2} total={4}>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start' }}>
        <div style={{ fontFamily: 'ui-monospace, monospace', fontSize: 14, letterSpacing: 2, opacity: 0.5, textTransform: 'uppercase', marginBottom: 32 }}>
          The math
        </div>
        <div style={{ fontFamily: '"Instrument Serif", serif', fontSize: 380, lineHeight: 0.85, letterSpacing: -6, fontWeight: 400 }}>
          5<span style={{ fontSize: 180, verticalAlign: 'top' }}>s</span>
        </div>
        <div style={{ fontSize: 32, maxWidth: 800, lineHeight: 1.3, marginTop: 12, textWrap: 'pretty' }}>
          The average time required to send or receive a text.
        </div>
        <div style={{ marginTop: 40, padding: '16px 20px', background: '#0B1D2E', color: '#F4EEE4', fontFamily: 'ui-monospace, monospace', fontSize: 14, letterSpacing: 1 }}>
          AT 80 KMPH · ~110 METRES · 23× CRASH RISK
        </div>
      </div>
    </Post2_IGSlide>
  );
}

function Post2_Slide3() {
  // Football field visual
  const yards = [0, 10, 20, 30, 40, 50, 40, 30, 20, 10, 0];
  return (
    <Post2_IGSlide slideNum={3} total={4} bg="#E8A33D" fg="#0B1D2E">
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <div style={{ fontFamily: 'ui-monospace, monospace', fontSize: 14, letterSpacing: 2, opacity: 0.7, textTransform: 'uppercase', marginBottom: 20 }}>
          Visualize it
        </div>
        <h2 style={{
          fontFamily: '"Instrument Serif", serif', fontSize: 92, lineHeight: 0.95,
          fontWeight: 400, letterSpacing: -1.5, margin: 0, textWrap: 'balance',
        }}>
          One "haan bhai" text =<br/>5 cricket pitches,<br/><span style={{ fontStyle: 'italic' }}>aankhein band.</span>
        </h2>
        {/* pitch */}
        <div style={{ marginTop: 60, background: '#0B1D2E', padding: '28px 20px', position: 'relative' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', color: '#F4EEE4', fontFamily: 'ui-monospace, monospace', fontSize: 11, marginBottom: 10 }}>
            {[0, 20, 40, 60, 80, 100, 110].map((m, i) => <span key={i}>{m}m</span>)}
          </div>
          <div style={{ height: 120, background: 'repeating-linear-gradient(90deg, rgba(244,238,228,0.15) 0 2px, transparent 2px 101px)', borderTop: '1px solid rgba(244,238,228,0.3)', borderBottom: '1px solid rgba(244,238,228,0.3)', position: 'relative' }}>
            {/* car glyph */}
            <div style={{ position: 'absolute', left: 8, top: '50%', transform: 'translateY(-50%)', width: 60, height: 30, background: '#E8A33D', borderRadius: 3 }} />
            {/* dashed path */}
            <div style={{ position: 'absolute', left: 70, right: 8, top: '50%', height: 2, background: 'repeating-linear-gradient(90deg, #F4EEE4 0 14px, transparent 14px 26px)', transform: 'translateY(-50%)' }} />
            {/* blindfold overlay */}
            <div style={{ position: 'absolute', inset: 0, background: 'rgba(11,29,46,0.35)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#F4EEE4', fontFamily: 'ui-monospace, monospace', fontSize: 14, letterSpacing: 3 }}>
              ▬▬▬ AANKHEIN BAND ▬▬▬
            </div>
          </div>
          <div style={{ marginTop: 14, color: '#F4EEE4', fontFamily: 'ui-monospace, monospace', fontSize: 11, letterSpacing: 1.5, textAlign: 'center', opacity: 0.7 }}>
            ~110 METRES · FIVE 22-YARD PITCHES OF ZERO AWARENESS
          </div>
        </div>
      </div>
    </Post2_IGSlide>
  );
}

function Post2_Slide4() {
  return (
    <Post2_IGSlide slideNum={4} total={4}>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <div style={{ fontFamily: 'ui-monospace, monospace', fontSize: 14, letterSpacing: 2, color: '#E8A33D', textTransform: 'uppercase', marginBottom: 24 }}>
          The scale
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 48 }}>
          <div>
            <div style={{ fontFamily: '"Instrument Serif", serif', fontSize: 180, lineHeight: 0.85, fontWeight: 400, letterSpacing: -3 }}>4.6L</div>
            <div style={{ fontSize: 20, opacity: 0.7, lineHeight: 1.4, marginTop: 8 }}>Road crashes in India<br/>each year <span style={{ opacity: 0.5 }}>(MoRTH)</span></div>
          </div>
          <div>
            <div style={{ fontFamily: '"Instrument Serif", serif', fontSize: 180, lineHeight: 0.85, fontWeight: 400, letterSpacing: -3 }}>1.7L<span style={{ fontSize: 50, verticalAlign: 'top' }}>+</span></div>
            <div style={{ fontSize: 20, opacity: 0.7, lineHeight: 1.4, marginTop: 8 }}>Lives lost each year —<br/>distraction is a top cause</div>
          </div>
        </div>
        <div style={{ marginTop: 80, paddingTop: 32, borderTop: `2px solid #0B1D2E` }}>
          <div style={{ fontFamily: '"Instrument Serif", serif', fontSize: 52, lineHeight: 1.1, fontStyle: 'italic', maxWidth: 820, textWrap: 'balance' }}>
            Bluetooth didn't fix it. The problem isn't the phone — it's the <span style={{ background: '#E8A33D', padding: '0 12px' }}>habit</span>.
          </div>
        </div>
        <div style={{ marginTop: 'auto', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', paddingBottom: 40 }}>
          <div style={{ fontSize: 18, opacity: 0.6, maxWidth: 520, lineHeight: 1.4 }}>
            Save karo. Share with the cousin who replies at every red light.
          </div>
          <div style={{ fontFamily: 'ui-monospace, monospace', fontSize: 12, letterSpacing: 2, textTransform: 'uppercase', border: '1.5px solid #0B1D2E', padding: '10px 16px' }}>
            Follow →
          </div>
        </div>
      </div>
    </Post2_IGSlide>
  );
}

window.Post2_Slide1 = Post2_Slide1;
window.Post2_Slide2 = Post2_Slide2;
window.Post2_Slide3 = Post2_Slide3;
window.Post2_Slide4 = Post2_Slide4;
