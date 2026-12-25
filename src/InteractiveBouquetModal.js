import React, { useEffect, useRef, useState, useCallback } from 'react';
import './InteractiveBouquetModal.css';

function computeItems(data) {
  return data.items.map((d) => {
    const xs = d.p.map((p) => p[0]);
    const ys = d.p.map((p) => p[1]);
    const bw = Math.max(...xs) - Math.min(...xs);
    const bh = Math.max(...ys) - Math.min(...ys);
    const cx = Math.min(...xs) + bw / 2;
    const cy = Math.min(...ys) + bh / 2;
    return { ...d, bw, bh, cx, cy };
  });
}

export default function InteractiveBouquetModal({
  bouquet,
  dataUrl,
  onClose,
}) {
  const [data, setData] = useState(null);
  const [items, setItems] = useState([]);
  const [exp, setExp] = useState(false);
  const [curIdx, setCurIdx] = useState(null);
  const [isOpen, setIsOpen] = useState(false);
  const [useStudio, setUseStudio] = useState(true);
  const [hoveredIdx, setHoveredIdx] = useState(null);
  const [touring, setTouring] = useState(false);

  const stageColRef = useRef(null);
  const stageRef = useRef(null);
  const camRef = useRef(null);
  const heroWrapRef = useRef(null);
  const heroImgRef = useRef(null);
  const imgRefs = useRef([]);
  const scaleRef = useRef(1);
  const seqRef = useRef(0);
  const tourIdRef = useRef(0);
  const touchRef = useRef({ x: 0, y: 0 });

  // Load interactive JSON lazily
  useEffect(() => {
    let alive = true;
    fetch(dataUrl)
      .then((r) => r.json())
      .then((json) => {
        if (!alive) return;
        setData(json);
        setItems(computeItems(json));
        // Pre-decode studio cutouts for flicker-free morph
        Object.values(json.studio || {}).forEach((st) => {
          const im = new Image();
          im.src = st.src;
        });
      })
      .catch((err) => console.error('Failed to load interactive bouquet:', err));
    return () => { alive = false; };
  }, [dataUrl]);

  const layoutCam = useCallback(() => {
    if (!data || !stageRef.current || !camRef.current) return;
    const w = stageRef.current.clientWidth;
    const h = stageRef.current.clientHeight;
    if (!w || !h) return;
    const s = Math.min(w / data.W, h / data.H);
    scaleRef.current = s;
    const cam = camRef.current;
    cam.style.width = `${data.W * s}px`;
    cam.style.height = `${data.H * s}px`;
    cam.style.left = `${(w - data.W * s) / 2}px`;
    cam.style.top = `${(h - data.H * s) / 2}px`;
  }, [data]);

  useEffect(() => {
    if (!data) return;
    layoutCam();
    const ro = new ResizeObserver(() => layoutCam());
    if (stageRef.current) ro.observe(stageRef.current);
    return () => ro.disconnect();
  }, [data, layoutCam]);

  const getHeroAsset = useCallback((o, studioFlag) => {
    const st = data?.studio?.[o.t];
    if (st && studioFlag) return { w: st.w, h: st.h, src: st.src, studio: true };
    return { w: o.w, h: o.h, src: o.src, studio: false };
  }, [data]);

  const getRestRect = useCallback((o, idx) => {
    const col = stageColRef.current;
    const stage = stageRef.current;
    const cam = camRef.current;
    if (!col || !stage || !cam) return { left: 0, top: 0, width: 100, height: 100 };
    if (exp && imgRefs.current[idx]) {
      const cr = col.getBoundingClientRect();
      const ir = imgRefs.current[idx].getBoundingClientRect();
      return { left: ir.left - cr.left, top: ir.top - cr.top, width: ir.width, height: ir.height };
    }
    const sr = stage.getBoundingClientRect();
    const cr = col.getBoundingClientRect();
    const s = scaleRef.current;
    return {
      left: sr.left - cr.left + cam.offsetLeft + o.x * s,
      top: sr.top - cr.top + cam.offsetTop + o.y * s,
      width: o.w * s,
      height: o.h * s,
    };
  }, [exp]);

  const getTargetRect = useCallback((o, studioFlag) => {
    const col = stageColRef.current;
    if (!col) return { left: 20, top: 20, width: 240, height: 240 };
    const a = getHeroAsset(o, studioFlag);
    const W = col.clientWidth;
    const H = col.clientHeight;
    const compact = window.innerWidth <= 760;
    const padX = compact ? 22 : 26;
    const padTop = compact ? 38 : 26;
    const padBot = compact ? 18 : 26;
    const aw = Math.max(110, W - padX * 2);
    const ah = Math.max(110, H - padTop - padBot);
    const maxScale = a.studio ? 1.08 : 1.4;
    const f = Math.min(aw / a.w, ah / a.h, maxScale);
    return {
      left: padX + (aw - a.w * f) / 2,
      top: padTop + (ah - a.h * f) / 2,
      width: a.w * f,
      height: a.h * f,
    };
  }, [getHeroAsset]);

  const applyRect = (el, r) => {
    el.style.left = `${r.left}px`;
    el.style.top = `${r.top}px`;
    el.style.width = `${r.width}px`;
    el.style.height = `${r.height}px`;
  };

  const zoomTo = useCallback((o) => {
    if (exp || !stageRef.current || !camRef.current) return;
    const w = stageRef.current.clientWidth;
    const h = stageRef.current.clientHeight;
    const s = scaleRef.current;
    const k = Math.max(1.3, Math.min(2.6, 0.72 * Math.min(w / (o.bw * s), h / (o.bh * s))));
    const cam = camRef.current;
    cam.style.transform = `translate(${w / 2 - cam.offsetLeft - k * o.cx * s}px, ${h / 2 - cam.offsetTop - k * o.cy * s}px) scale(${k})`;
  }, [exp]);

  const stopTour = useCallback(() => {
    tourIdRef.current = 0;
    setTouring(false);
  }, []);

  const openFlower = useCallback((idx) => {
    if (!data || !items[idx] || !heroWrapRef.current || !heroImgRef.current) return;
    const o = items[idx];
    const my = ++seqRef.current;
    const wasOpen = curIdx !== null && isOpen;

    setCurIdx(idx);
    setUseStudio(true);
    setHoveredIdx(null);

    const a = getHeroAsset(o, true);
    const from = getRestRect(o, idx);
    const to = getTargetRect(o, true);
    const wrap = heroWrapRef.current;
    const img = heroImgRef.current;

    wrap.style.transition = 'none';
    wrap.classList.remove('revealed', 'closing');
    img.src = a.src;
    wrap.style.display = 'block';

    if (wasOpen) {
      zoomTo(o);
      applyRect(wrap, to);
      // force reflow
      void wrap.offsetWidth;
      requestAnimationFrame(() => {
        if (my !== seqRef.current) return;
        wrap.classList.add('revealed');
      });
    } else {
      applyRect(wrap, from);
      void wrap.offsetWidth;
      zoomTo(o);
      setIsOpen(true);
      wrap.style.transition =
        'left 1.55s cubic-bezier(.42,0,.22,1), top 1.55s cubic-bezier(.42,0,.22,1), width 1.55s cubic-bezier(.42,0,.22,1), height 1.55s cubic-bezier(.42,0,.22,1)';
      applyRect(wrap, to);
      requestAnimationFrame(() => {
        if (my !== seqRef.current) return;
        wrap.classList.add('revealed');
      });
    }
  }, [data, items, curIdx, isOpen, getHeroAsset, getRestRect, getTargetRect, zoomTo]);

  const closeFlower = useCallback(() => {
    return new Promise((resolve) => {
      if (curIdx === null) { resolve(); return; }
      const o = items[curIdx];
      const idx = curIdx;
      const my = ++seqRef.current;
      const wrap = heroWrapRef.current;
      setIsOpen(false);
      if (camRef.current) camRef.current.style.transform = '';

      if (wrap && isOpen && o) {
        wrap.classList.remove('revealed');
        wrap.classList.add('closing');
        wrap.style.transition =
          'left 1.25s cubic-bezier(.42,0,.22,1), top 1.25s cubic-bezier(.42,0,.22,1), width 1.25s cubic-bezier(.42,0,.22,1), height 1.25s cubic-bezier(.42,0,.22,1)';
        applyRect(wrap, getRestRect(o, idx));
        setTimeout(() => {
          if (my !== seqRef.current) { resolve(); return; }
          wrap.style.display = 'none';
          wrap.classList.remove('revealed', 'closing');
          setCurIdx(null);
          resolve();
        }, 1260);
      } else {
        if (wrap) {
          wrap.style.display = 'none';
          wrap.classList.remove('revealed', 'closing');
        }
        setCurIdx(null);
        resolve();
      }
    });
  }, [curIdx, items, isOpen, getRestRect]);

  const stepFlower = useCallback((dir) => {
    if (!data || curIdx === null) return;
    stopTour();
    const types = Object.keys(data.info);
    const curType = items[curIdx].t;
    const nextType = types[(types.indexOf(curType) + dir + types.length) % types.length];
    const nextIdx = items.findIndex((o) => o.t === nextType);
    if (nextIdx >= 0) openFlower(nextIdx);
  }, [data, curIdx, items, openFlower, stopTour]);

  const toggleStudio = useCallback(() => {
    if (curIdx === null || !data) return;
    const o = items[curIdx];
    if (!data.studio?.[o.t]) return;
    const next = !useStudio;
    setUseStudio(next);
    const wrap = heroWrapRef.current;
    const img = heroImgRef.current;
    if (!wrap || !img) return;
    wrap.classList.remove('revealed');
    setTimeout(() => {
      const a = getHeroAsset(o, next);
      img.src = a.src;
      wrap.style.transition =
        'left .85s cubic-bezier(.42,0,.22,1), top .85s cubic-bezier(.42,0,.22,1), width .85s cubic-bezier(.42,0,.22,1), height .85s cubic-bezier(.42,0,.22,1)';
      applyRect(wrap, getTargetRect(o, next));
      void wrap.offsetWidth;
      wrap.classList.add('revealed');
    }, 240);
  }, [curIdx, data, items, useStudio, getHeroAsset, getTargetRect]);

  const toggleSplit = useCallback(async () => {
    stopTour();
    if (curIdx !== null) await closeFlower();
    setExp((v) => !v);
  }, [curIdx, closeFlower, stopTour]);

  const runTour = useCallback(async () => {
    if (!data) return;
    if (tourIdRef.current) {
      stopTour();
      await closeFlower();
      return;
    }
    const my = Date.now();
    tourIdRef.current = my;
    setTouring(true);
    setExp(false);
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    await wait(350);
    for (const t of Object.keys(data.info)) {
      if (tourIdRef.current !== my) return;
      const idx = items.findIndex((o) => o.t === t);
      if (idx >= 0) openFlower(idx);
      await wait(4400);
      if (tourIdRef.current !== my) return;
      await closeFlower();
      await wait(700);
    }
    stopTour();
  }, [data, items, openFlower, closeFlower, stopTour]);

  // Match catalog tag text ("1 Stem Stargazer Lily") to flower type key ("lily")
  const matchTagToType = useCallback((tagText) => {
    if (!data?.tagMatch) return null;
    const low = tagText.toLowerCase();
    for (const [needle, type] of data.tagMatch) {
      if (low.includes(needle)) return type;
    }
    return null;
  }, [data]);

  const openByType = useCallback((type) => {
    if (!type) return;
    stopTour();
    const idx = items.findIndex((o) => o.t === type);
    if (idx >= 0) openFlower(idx);
  }, [items, openFlower, stopTour]);

  // Keyboard navigation inside modal
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        if (curIdx !== null) { stopTour(); closeFlower(); }
        else onClose();
      } else if (curIdx !== null && e.key === 'ArrowRight') {
        stepFlower(1);
      } else if (curIdx !== null && e.key === 'ArrowLeft') {
        stepFlower(-1);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [curIdx, closeFlower, stepFlower, stopTour, onClose]);

  const curItem = curIdx !== null ? items[curIdx] : null;
  const curInfo = curItem && data ? data.info[curItem.t] : null;
  const hasStudio = !!(curItem && data?.studio?.[curItem.t]);

  const getSplitTransform = (o, isPoly) => {
    if (!exp || !data) return '';
    const n = data.slots.indexOf(o.n);
    if (n < 0) return '';
    const dx = ((n % 3) + 0.5) * data.W / 3 - o.cx;
    const dy = (Math.floor(n / 3) + 0.5) * data.H / 6 - o.cy;
    const k = Math.min(1, data.W / 3.2 / o.bw, data.H / 6.4 / o.bh);
    return isPoly
      ? `translate(${dx}px, ${dy}px) scale(${k})`
      : `translate(${(dx / o.w) * 100}%, ${(dy / o.h) * 100}%) scale(${k})`;
  };

  return (
    <div className="image-modal-overlay" onClick={onClose}>
      <div
        className="image-modal-container ib-modal-container"
        onClick={(e) => e.stopPropagation()}
        onTouchStart={(e) => {
          if (curIdx === null || e.touches.length !== 1) return;
          touchRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
        }}
        onTouchEnd={(e) => {
          if (curIdx === null || !touchRef.current.x) return;
          const dx = e.changedTouches[0].clientX - touchRef.current.x;
          const dy = e.changedTouches[0].clientY - touchRef.current.y;
          touchRef.current.x = 0;
          if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.4) {
            stepFlower(dx < 0 ? 1 : -1);
          }
        }}
      >
        <button
          className="image-modal-close"
          onClick={() => { stopTour(); onClose(); }}
          aria-label="Close"
        >
          ✕
        </button>

        <div className="image-modal-content ib-modal-content">
          {/* LEFT: Interactive Bouquet Stage */}
          <div
            ref={stageColRef}
            className={`ib-stage-col ${exp ? 'ib-exp' : ''} ${curIdx !== null ? 'ib-busy' : ''} ${isOpen ? 'ib-open' : ''}`}
          >
            {!data ? (
              <div className="ib-loading">Loading interactive bouquet…</div>
            ) : (
              <>
                <div className="ib-stage" ref={stageRef}>
                  <div className="ib-cam" ref={camRef}>
                    <img className="ib-base" src={data.base} alt={bouquet.name} />
                    {items.map((o, idx) => (
                      <img
                        key={o.n}
                        ref={(el) => { imgRefs.current[idx] = el; }}
                        src={o.src}
                        alt=""
                        className={`ib-fl ${hoveredIdx === idx && !exp && curIdx === null ? 'hot' : ''}`}
                        style={{
                          left: `${(o.x / data.W) * 100}%`,
                          top: `${(o.y / data.H) * 100}%`,
                          width: `${(o.w / data.W) * 100}%`,
                          transitionDelay: `${idx * 30}ms`,
                          transform: getSplitTransform(o, false),
                        }}
                      />
                    ))}
                    <svg className="ib-svg" viewBox={`0 0 ${data.W} ${data.H}`}>
                      {items.map((o, idx) => (
                        <polygon
                          key={o.n}
                          className="ib-poly"
                          points={o.p.join(' ')}
                          tabIndex={0}
                          role="button"
                          aria-label={data.info[o.t]?.name || o.t}
                          style={{
                            transformOrigin: `${o.cx}px ${o.cy}px`,
                            transitionDelay: `${idx * 30}ms`,
                            transform: getSplitTransform(o, true),
                          }}
                          onClick={() => { stopTour(); openFlower(idx); }}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault();
                              stopTour();
                              openFlower(idx);
                            }
                          }}
                          onPointerEnter={() => curIdx === null && !exp && setHoveredIdx(idx)}
                          onPointerLeave={() => setHoveredIdx(null)}
                        />
                      ))}
                      {items.map((o) => (
                        <circle key={`dot-${o.n}`} className="ib-dot" cx={o.cx} cy={o.cy} r={13} />
                      ))}
                    </svg>
                  </div>
                </div>

                <div className="ib-stage-bar">
                  <button type="button" className="ib-ctrl-btn primary" onClick={toggleSplit}>
                    {exp ? 'Reassemble' : 'Separate blooms'}
                  </button>
                  <button type="button" className="ib-ctrl-btn" onClick={runTour}>
                    {touring ? '■ Stop' : '▶ Tour'}
                  </button>
                </div>

                <div
                  className="ib-veil"
                  onClick={() => { stopTour(); closeFlower(); }}
                />
                <div className="ib-hero-wrap" ref={heroWrapRef} style={{ display: 'none' }}>
                  <img className="ib-hero-img" ref={heroImgRef} alt={curInfo?.name || ''} />
                </div>
              </>
            )}
          </div>

          {/* RIGHT: Solyminx Bouquet Details OR Selected Flower Details */}
          <div className="image-modal-details ib-details-col">
            {curInfo ? (
              <div className="ib-flower-panel" key={curItem.t}>
                <div className="ib-mode-row">
                  <span className="ib-qty">{curInfo.qty}</span>
                  {hasStudio && (
                    <button type="button" className="ib-mode-btn" onClick={toggleStudio}>
                      {useStudio ? '✨ Studio · View in bouquet' : '💐 In bouquet · Enhance'}
                    </button>
                  )}
                </div>
                <h2 className="ib-flower-title">{curInfo.name}</h2>
                <p className="ib-flower-desc">{curInfo.desc}</p>
                <div className="ib-nav-row">
                  <button
                    type="button"
                    className="ib-nav-btn icon"
                    aria-label="Previous flower"
                    onClick={() => stepFlower(-1)}
                  >
                    ‹
                  </button>
                  <button
                    type="button"
                    className="ib-nav-btn back"
                    onClick={() => { stopTour(); closeFlower(); }}
                  >
                    Back to bouquet
                  </button>
                  <button
                    type="button"
                    className="ib-nav-btn icon"
                    aria-label="Next flower"
                    onClick={() => stepFlower(1)}
                  >
                    ›
                  </button>
                </div>
              </div>
            ) : (
              <>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px' }}>
                  <h2 className="modal-product-name" style={{ margin: 0 }}>
                    {bouquet.name} {bouquet.number || bouquet.computedNumber}
                  </h2>
                  {!bouquet.isAvailable && (
                    <span className="modal-unavailable-tag">🚫 Sold Out / Not Available</span>
                  )}
                </div>

                {bouquet.salePrice ? (
                  <div className="modal-price-pill sale">
                    <span className="modal-price-original">{bouquet.price}</span>
                    <span className="modal-price-sale">{bouquet.salePrice}</span>
                  </div>
                ) : (
                  <div className="modal-price-pill">{bouquet.price}</div>
                )}

                <div className="modal-divider" />

                <div className="modal-section">
                  <div className="modal-section-label">Main Flowers</div>
                  <div className="modal-tags">
                    {bouquet.mainFlowers.map((f, i) => {
                      const t = matchTagToType(f);
                      return (
                        <button
                          key={i}
                          type="button"
                          className="modal-tag ib-tag-btn"
                          onClick={() => openByType(t)}
                          disabled={!t}
                        >
                          {t && <span className="ib-tag-dot" />}
                          {f}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="modal-section">
                  <div className="modal-section-label filler-label">Fillers</div>
                  <div className="modal-tags">
                    {bouquet.fillers.map((f, i) => {
                      const t = matchTagToType(f);
                      return (
                        <button
                          key={i}
                          type="button"
                          className="modal-tag filler-tag ib-tag-btn"
                          onClick={() => openByType(t)}
                          disabled={!t}
                        >
                          {t && <span className="ib-tag-dot" />}
                          {f}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <p className="ib-hint">✨ Tap any flower or pill to inspect up close</p>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
