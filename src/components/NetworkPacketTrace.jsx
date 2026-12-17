import { useEffect, useRef, useState } from "react";

export function NetworkPacketTrace({ state = "idle", className = "" }) {
  const dotRefs = useRef(
    Array.from({ length: 16 }, () => Array(4).fill(null))
  );
  const pulsesRef = useRef(Array(16).fill(null));
  const queueOrderRef = useRef([]);
  const nextSpawnAtRef = useRef(0);
  const visitCountsRef = useRef(Array(9).fill(0));
  const stateRef = useRef(state);

  const [reducedMotion, setReducedMotion] = useState(false);
  const [hoveredNode, setHoveredNode] = useState(null);
  const [tick, setTick] = useState(0);
  const [announce, setAnnounce] = useState("");

  const VIEW_W = 320;
  const VIEW_H = 180;

  const NODES = [
    { x: 38, y: 92 },
    { x: 98, y: 36 },
    { x: 92, y: 152 },
    { x: 163, y: 55 },
    { x: 156, y: 124 },
    { x: 228, y: 26 },
    { x: 222, y: 93 },
    { x: 230, y: 146 },
    { x: 282, y: 102 },
  ];

  const EDGES = [
    [0, 1], [0, 2], [1, 3], [2, 3], [2, 4],
    [3, 5], [3, 6], [4, 6], [4, 7], [5, 6],
    [6, 7], [6, 8], [7, 8],
  ];

  const EDGE_WEIGHT = EDGES.map(([a, b]) => 
    (a === 6 || b === 6 ? 2.4 : a === 3 || b === 3 ? 1.6 : 1)
  );

  const ERROR_NODE = 6;

  const ADJACENCY = NODES.map(() => []);
  EDGES.forEach(([a, b]) => {
    ADJACENCY[a].push(b);
    ADJACENCY[b].push(a);
  });

  const randomWalk = (start, hops) => {
    const path = [start];
    let prev = -1;
    let cur = start;
    for (let i = 0; i < hops; i++) {
      const neighbors = ADJACENCY[cur];
      const candidates = neighbors.filter((n) => n !== prev);
      const pool = candidates.length > 0 ? candidates : neighbors;
      const next = pool[Math.floor(Math.random() * pool.length)];
      path.push(next);
      prev = cur;
      cur = next;
    }
    return path;
  };

  const bfsPath = (start, target) => {
    if (start === target) return [start];
    const prev = new Array(NODES.length).fill(-1);
    const visited = new Array(NODES.length).fill(false);
    visited[start] = true;
    const queue = [start];
    while (queue.length) {
      const cur = queue.shift();
      if (cur === target) break;
      for (const n of ADJACENCY[cur]) {
        if (!visited[n]) {
          visited[n] = true;
          prev[n] = cur;
          queue.push(n);
        }
      }
    }
    const path = [];
    let cur = target;
    while (cur !== -1) {
      path.unshift(cur);
      if (cur === start) break;
      cur = prev[cur];
    }
    return path.length > 1 ? path : [start, target];
  };

  const easeInOutCubic = (t) => {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  };

  const TAIL_COUNT = 3;
  const QUEUE_CAP = 6;

  const CONCURRENCY = { idle: 3, active: 10, error: 4 };
  const SPAWN_RANGE = {
    idle: [900, 1800],
    active: [150, 400],
    error: [400, 900],
  };

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = () => setReducedMotion(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    stateRef.current = state;
    pulsesRef.current = Array(16).fill(null);
    queueOrderRef.current = [];
    nextSpawnAtRef.current = 0;
    for (const slot of dotRefs.current) {
      for (const el of slot) {
        if (el) el.style.opacity = "0";
      }
    }
    const text =
      state === "error"
        ? `Network error — packets queuing at node ${ERROR_NODE + 1}.`
        : state === "active"
          ? "Network active — dense traffic."
          : "Network idle.";
    setAnnounce(text);
  }, [state]);

  useEffect(() => {
    if (reducedMotion) return;
    let raf = 0;
    let last = performance.now();

    const setDot = (el, x, y, opacity) => {
      if (!el) return;
      el.setAttribute("cx", String(x));
      el.setAttribute("cy", String(y));
      el.style.opacity = String(opacity);
    };

    const step = (now) => {
      const dt = now - last;
      last = now;
      const cur = stateRef.current;
      const pulses = pulsesRef.current;
      const concurrency = CONCURRENCY[cur];
      const [minSpawn, maxSpawn] = SPAWN_RANGE[cur];

      if (now >= nextSpawnAtRef.current) {
        const traveling = pulses.filter((p) => p && !p.queued).length;
        if (traveling < concurrency) {
          const slot = pulses.findIndex((p) => p === null);
          if (slot !== -1) {
            let path;
            if (cur === "error") {
              let start = Math.floor(Math.random() * NODES.length);
              if (start === ERROR_NODE) start = (start + 1) % NODES.length;
              path = bfsPath(start, ERROR_NODE);
            } else {
              const start = Math.floor(Math.random() * NODES.length);
              path = randomWalk(start, 3 + Math.floor(Math.random() * 4));
            }
            const duration = 550 + Math.random() * 400;
            pulses[slot] = { path, hop: 0, t: 0, speedPerMs: 1 / duration, queued: false };
          }
        }
        nextSpawnAtRef.current = now + minSpawn + Math.random() * (maxSpawn - minSpawn);
      }

      for (let i = 0; i < pulses.length; i++) {
        const p = pulses[i];
        if (!p || p.queued) continue;
        p.t += p.speedPerMs * dt;
        if (p.t >= 1) {
          const arrivedIdx = p.hop + 1;
          const arrivedNode = p.path[arrivedIdx];
          visitCountsRef.current[arrivedNode] += 1;
          if (arrivedIdx >= p.path.length - 1) {
            if (cur === "error" && arrivedNode === ERROR_NODE) {
              p.queued = true;
              p.t = 1;
              queueOrderRef.current.push(i);
              if (queueOrderRef.current.length > QUEUE_CAP) {
                const evict = queueOrderRef.current.shift();
                pulses[evict] = null;
              }
            } else {
              pulses[i] = null;
            }
          } else {
            p.hop = arrivedIdx;
            p.t = 0;
          }
        }
      }

      for (let i = 0; i < pulses.length; i++) {
        const p = pulses[i];
        const refs = dotRefs.current[i];
        if (!p) {
          for (const el of refs) if (el) el.style.opacity = "0";
          continue;
        }
        if (p.queued) {
          const qIdx = Math.max(0, queueOrderRef.current.indexOf(i));
          const node = NODES[ERROR_NODE];
          setDot(refs[0], node.x - 9, node.y - 12 - qIdx * 5, 1);
          for (let k = 1; k <= TAIL_COUNT; k++) if (refs[k]) refs[k].style.opacity = "0";
          continue;
        }
        const a = NODES[p.path[p.hop]];
        const b = NODES[p.path[p.hop + 1]];
        const eased = easeInOutCubic(p.t);
        setDot(refs[0], a.x + (b.x - a.x) * eased, a.y + (b.y - a.y) * eased, 1);
        for (let k = 1; k <= TAIL_COUNT; k++) {
          const tt = Math.max(0, eased - k * 0.14);
          const op = tt > 0 || eased > 0 ? Math.max(0.1, 1 - k * 0.3) : 0;
          setDot(refs[k], a.x + (b.x - a.x) * tt, a.y + (b.y - a.y) * tt, op);
        }
      }

      raf = requestAnimationFrame(step);
    };

    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [reducedMotion]);

  useEffect(() => {
    if (hoveredNode === null) return;
    const id = window.setInterval(() => setTick((t) => t + 1), 500);
    return () => window.clearInterval(id);
  }, [hoveredNode]);

  const openNode = (idx) => setHoveredNode(idx);
  const closeNode = (idx) => setHoveredNode((cur) => (cur === idx ? null : cur));

  const hovered = hoveredNode !== null ? NODES[hoveredNode] : null;
  const throughput = hoveredNode !== null ? visitCountsRef.current[hoveredNode] : 0;

  return (
    <div className={`network-trace-wrapper ${className}`}>
      <style>{`
        @keyframes ns-pk-blink { 0%, 100% { opacity: 1; } 50% { opacity: 0.35; } }
        .ns-pk-blink { animation: ns-pk-blink 1.1s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) {
          .ns-pk-blink { animation: none; }
        }
        .network-trace-wrapper {
          position: relative;
          display: inline-block;
        }
        .network-trace-tooltip {
          pointer-events: none;
          position: absolute;
          z-index: 10;
          transform: translate(-50%, -100%);
          white-space: nowrap;
          border-radius: 6px;
          border: 1px solid rgba(197, 160, 40, 0.3);
          background: rgba(13, 27, 62, 0.95);
          padding: 4px 8px;
          font-family: 'Share Tech Mono', monospace;
          font-size: 11px;
          color: var(--gold);
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
        }
      `}</style>
      <span role="status" aria-live="polite" aria-atomic="true" style={{ position: 'absolute', left: '-10000px' }}>
        {announce}
      </span>

      <svg
        viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
        width="100%"
        style={{ maxWidth: VIEW_W }}
        focusable="false"
      >
        <g aria-hidden="true">
          {EDGES.map(([a, b], i) => {
            const na = NODES[a];
            const nb = NODES[b];
            const isHoverRoute = hoveredNode !== null && (a === hoveredNode || b === hoveredNode);
            const width = reducedMotion ? 0.6 + EDGE_WEIGHT[i] * 0.7 : isHoverRoute ? 1.6 : 1;
            return (
              <line
                key={i}
                x1={na.x}
                y1={na.y}
                x2={nb.x}
                y2={nb.y}
                stroke={isHoverRoute ? "var(--gold)" : "rgba(197, 160, 40, 0.2)"}
                strokeWidth={width}
                strokeLinecap="round"
              />
            );
          })}
        </g>

        {!reducedMotion && (
          <g aria-hidden="true">
            {Array.from({ length: 16 }, (_, i) => (
              <g key={i}>
                {Array.from({ length: TAIL_COUNT + 1 }, (_, k) => (
                  <circle
                    key={k}
                    ref={(el) => {
                      dotRefs.current[i][k] = el;
                    }}
                    r={k === 0 ? 2 : 1.4}
                    fill="var(--gold)"
                    opacity={0}
                    cx={-10}
                    cy={-10}
                  />
                ))}
              </g>
            ))}
          </g>
        )}

        {reducedMotion && state === "error" && (
          <g aria-hidden="true">
            {[0, 1, 2].map((k) => (
              <circle
                key={k}
                cx={NODES[ERROR_NODE].x - 9}
                cy={NODES[ERROR_NODE].y - 12 - k * 5}
                r={1.4}
                fill="var(--gold)"
                opacity={1 - k * 0.25}
              />
            ))}
          </g>
        )}

        {NODES.map((n, i) => {
          const isHovered = hoveredNode === i;
          const isError = state === "error" && i === ERROR_NODE;
          return (
            <circle
              key={i}
              role="button"
              tabIndex={0}
              aria-label={`Network node ${i + 1}${isError ? ", congested" : ""}`}
              aria-describedby={isHovered ? "network-packet-trace-tip" : undefined}
              cx={n.x}
              cy={n.y}
              r={isHovered ? 5.5 : 4}
              fill={isError ? "var(--red)" : "var(--gold)"}
              className={isError ? "ns-pk-blink" : undefined}
              style={{ cursor: "pointer", outline: "none" }}
              onPointerEnter={() => openNode(i)}
              onPointerLeave={() => closeNode(i)}
              onFocus={() => openNode(i)}
              onBlur={() => closeNode(i)}
              onKeyDown={(e) => {
                if (e.key === "Escape") closeNode(i);
              }}
            />
          );
        })}

        {hoveredNode !== null && (
          <circle
            cx={NODES[hoveredNode].x}
            cy={NODES[hoveredNode].y}
            r={8}
            fill="none"
            stroke="var(--gold)"
            strokeWidth={1}
            opacity={0.35}
            aria-hidden="true"
          />
        )}
      </svg>

      {hovered && (
        <div
          id="network-packet-trace-tip"
          role="tooltip"
          aria-live="off"
          className="network-trace-tooltip"
          style={{
            left: `${(hovered.x / VIEW_W) * 100}%`,
            top: `${(hovered.y / VIEW_H) * 100 - 4}%`,
          }}
        >
          Node {hoveredNode + 1} — {throughput} routed
        </div>
      )}
    </div>
  );
}
