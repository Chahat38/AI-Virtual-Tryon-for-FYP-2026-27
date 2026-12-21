import { useEffect, useRef } from "react";
import "../styles/handTryOn.css";
import { initHandTryOn } from "../lib/handTryOn/engine";

// Live camera try-on for watches, bangles and rings.
// Runs the hand-tracking engine inside this component instead of an iframe.
function HandTryOn({ active = true }) {
  const rootRef = useRef(null);
  const engineRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;

    let engine = null;
    try {
      engine = initHandTryOn(root);
      engineRef.current = engine;
    } catch (error) {
      console.error("Hand try-on engine failed to start", error);
    }

    return () => {
      if (engine) engine.destroy();
      engineRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (!active && engineRef.current) engineRef.current.pause();
  }, [active]);

  return (
    <div
      ref={rootRef}
      className={`hand-tryon-root ${active ? "" : "hidden"}`}
      aria-hidden={!active}
    >
      <section className="studio" id="studio">
        <div className="wrap">
          <div className="stagewrap">
            <div className="viewport">
              <div id="stage">
                <video id="vid" playsInline muted />
                <img id="pic" alt="" />
                <canvas id="cv" />
                <canvas id="cv3" />
                <div id="boot">
                  <div className="ring" />
                  <div id="bootT">Preparing your studio…</div>
                  <div className="bar">
                    <i id="barI" />
                  </div>
                  <small>Cached on your device — later visits open instantly.</small>
                </div>
              </div>
              <span className="corner tl">CAMERA / LIVE</span>
              <span className="corner tr">AR · 01</span>
              <div id="hint">
                Press <b>Start Camera</b>, then choose a piece from the collection
                and show your hand.
              </div>
              <div id="msg" aria-live="polite">
                Loading hand engine…
              </div>
            </div>
            <div className="controls">
              <button type="button" className="btn" id="bCam" disabled>
                Start Camera
              </button>
              <button type="button" className="btn ghost" id="bFlipCam">
                Use Back Camera
              </button>
              <button type="button" className="btn ghost" id="bSnap" disabled>
                Save Snapshot
              </button>
              <button type="button" className="btn ghost" id="bStop" disabled>
                Stop
              </button>
            </div>
          </div>
          <aside className="side">
            <h2>Your look</h2>
            <p>
              Show the back of your hand. Watch, bangle and ring can be worn
              together and follow every move.
            </p>
            <div className="tip">
              <b>Auto-fit is on.</b> Each piece sizes itself to you. Fine-tune
              with the sliders if you want — <b>Back to auto-fit</b> resets it.
            </div>
            <div id="worn" />
          </aside>
        </div>
      </section>

      <section className="shop" id="shop">
        <div className="wrap">
          <h2 className="title">The collection</h2>
          <p className="sub">Three pieces. Infinite combinations.</p>
          <div className="tabs" id="tabs" />
          <div className="grid" id="grid">
            <p style={{ gridColumn: "1/-1", textAlign: "center", color: "#8d98aa" }}>
              Loading collection…
            </p>
          </div>
        </div>
      </section>

      <div id="toast" role="status" aria-live="polite" />
    </div>
  );
}

export default HandTryOn;
