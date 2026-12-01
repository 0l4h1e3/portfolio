const TICKS = Array.from({ length: 41 }, (_, i) => i);

export default function DepthRuler() {
  return (
    <>
      <aside className="ruler" aria-hidden="true">
        <div className="ruler-track" id="track">
          <div className="ruler-line" />
          <div className="ruler-fill" id="fill" />
          {TICKS.map((i) => (
            <div key={i} className={'tick' + (i % 5 === 0 ? ' major' : '')} style={{ top: (i / 40) * 100 + '%' }}>
              {i % 5 === 0 ? <b>{(i * 100).toLocaleString('en-US')}</b> : null}
            </div>
          ))}
          <div className="ruler-mark" id="mark">
            <span className="dot" />
            <span className="pill">
              <b id="depth">0m</b>
              <i id="zone">표층</i>
            </span>
          </div>
        </div>
      </aside>
      <div className="depthchip" aria-hidden="true">
        <b id="depth2">0m</b>
        <i id="zone2">표층</i>
      </div>
    </>
  );
}
