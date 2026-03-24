import { useState, useEffect, useCallback, useRef } from "react";
import { getUsers, sendUserLocation, getAlerts } from "../utils/api";

const API = 'http://localhost:8000/api';


// ── Toast Notification System ─────────────────────────────────────────────────
function ToastContainer({ toasts, onRemove }) {
  return (
    <div style={{
      position: "fixed", top: 16, right: 16,
      zIndex: 9999, display: "flex", flexDirection: "column", gap: 10,
      maxWidth: 340, pointerEvents: "none"
    }}>
      {toasts.map((t) => (
        <div key={t.id} style={{
          background: t.type === "emergency" ? "#2d0a0a" :
                      t.type === "police"    ? "#0a1a2d" :
                      t.type === "accident"  ? "#2d1a00" : "#0a2d1a",
          border: `1px solid ${
            t.type === "emergency" ? "#ff4d4d" :
            t.type === "police"   ? "#3b82f6" :
            t.type === "accident" ? "#ff8c00" : "#27c93f"
          }`,
          borderRadius: 12, padding: "14px 16px",
          display: "flex", alignItems: "flex-start", gap: 10,
          pointerEvents: "all",
          animation: "slideIn 0.3s ease",
          boxShadow: `0 4px 24px ${
            t.type === "emergency" ? "rgba(255,77,77,0.2)" :
            t.type === "police"   ? "rgba(59,130,246,0.2)" :
            t.type === "accident" ? "rgba(255,140,0,0.2)" : "rgba(39,201,63,0.2)"
          }`
        }}>
          <span style={{ fontSize: 22, flexShrink: 0 }}>{t.icon}</span>
          <div style={{ flex: 1 }}>
            <div style={{ color: "#fff", fontSize: 13, fontWeight: 600, lineHeight: 1.5 }}>
              {t.message}
            </div>
          </div>
          <button onClick={() => onRemove(t.id)} style={{
            background: "none", border: "none", color: "#64748b",
            cursor: "pointer", fontSize: 16, padding: 0, flexShrink: 0, lineHeight: 1
          }}>✕</button>
        </div>
      ))}
    </div>
  );
}

// ── Traffic Signal with optional message ──────────────────────────────────────
function TrafficSignal({ state, showAmbulanceMsg }) {
  const colors = { red: "#ff4d4d", amber: "#ffbd2e", green: "#27c93f" };
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
      <div style={{
        display: "flex", flexDirection: "column", alignItems: "center",
        gap: 3, background: "#111", borderRadius: 6,
        padding: "5px 4px", border: "1px solid #222"
      }}>
        {["red", "amber", "green"].map((c) => (
          <div key={c} style={{
            width: 12, height: 12, borderRadius: "50%",
            background: state === c ? colors[c] : "#1a1a1a",
            boxShadow: state === c ? `0 0 8px ${colors[c]}` : "none",
            transition: "all 0.3s"
          }} />
        ))}
      </div>
      {/* Ambulance approaching message */}
      {showAmbulanceMsg && (
        <div style={{
          background: "rgba(255,140,0,0.15)",
          border: "1px solid rgba(255,140,0,0.6)",
          borderRadius: 6, padding: "4px 8px",
          color: "#ff8c00", fontSize: 10, fontWeight: 700,
          textAlign: "center", whiteSpace: "nowrap",
          animation: "pulse 1s infinite",
          maxWidth: 120
        }}>
          🚑 Ambulance<br/>approaching!<br/>Give way
        </div>
      )}
    </div>
  );
}

// ── Simulated Map ─────────────────────────────────────────────────────────────
function SimulatedMap({ emergencyActive, ambulanceX, onCrowdChange, accidentDetected }) {
  const createUsers = () =>
    Array.from({ length: 8 }, (_, i) => ({
      id: i,
      x: 10 + Math.random() * 75,
      y: 10 + Math.random() * 75,
      dx: (Math.random() - 0.5) * 1.2,
      dy: (Math.random() - 0.5) * 1.2,
    }));

  const [users, setUsers] = useState(createUsers);
  const [signalState, setSignalState] = useState("red");

  // Move users
  useEffect(() => {
    const iv = setInterval(() => {
      setUsers((prev) => {
        const next = prev.map((u) => {
          let nx = u.x + u.dx, ny = u.y + u.dy;
          let ndx = u.dx, ndy = u.dy;
          if (nx < 5 || nx > 90) ndx = -ndx;
          if (ny < 5 || ny > 90) ndy = -ndy;
          return { ...u, x: nx, y: ny, dx: ndx, dy: ndy };
        });
        const isCrowded = next.some((a) =>
          next.some((b) => a.id !== b.id && Math.abs(a.x - b.x) < 8 && Math.abs(a.y - b.y) < 8)
        );
        onCrowdChange(isCrowded);
        return next;
      });
    }, 200);
    return () => clearInterval(iv);
  }, [onCrowdChange]);

  // Signal cycle
  useEffect(() => {
    if (emergencyActive) { setSignalState("green"); return; }
    const cycle = ["red", "amber", "green"];
    let idx = 0;
    const iv = setInterval(() => { idx = (idx + 1) % 3; setSignalState(cycle[idx]); }, 1800);
    return () => clearInterval(iv);
  }, [emergencyActive]);

  const crowded = users.some((a) =>
    users.some((b) => a.id !== b.id && Math.abs(a.x - b.x) < 8 && Math.abs(a.y - b.y) < 8)
  );

  // Show ambulance approaching msg near a signal when ambulance is close to it
  // Signal 1 is at ~33%, Signal 2 at ~62%
  const nearSignal1 = emergencyActive && ambulanceX > 20 && ambulanceX < 45;
  const nearSignal2 = emergencyActive && ambulanceX > 50 && ambulanceX < 74;

  const gridBg = {
    backgroundImage: `
      linear-gradient(rgba(0,255,127,0.04) 1px, transparent 1px),
      linear-gradient(90deg, rgba(0,255,127,0.04) 1px, transparent 1px)
    `,
    backgroundSize: "40px 40px",
  };

  return (
    <div style={{ position: "relative", width: "100%", height: "100%", background: "#0a0e14", borderRadius: 10, overflow: "hidden", ...gridBg }}>
      {/* Roads */}
      <div style={{ position: "absolute", top: "47%", left: 0, right: 0, height: 28, background: "rgba(255,200,50,0.05)", borderTop: "1px solid rgba(255,200,50,0.15)", borderBottom: "1px solid rgba(255,200,50,0.15)" }} />
      <div style={{ position: "absolute", left: "33%", top: 0, bottom: 0, width: 28, background: "rgba(255,255,255,0.03)", borderLeft: "1px solid rgba(255,255,255,0.06)", borderRight: "1px solid rgba(255,255,255,0.06)" }} />
      <div style={{ position: "absolute", left: "62%", top: 0, bottom: 0, width: 28, background: "rgba(255,255,255,0.03)", borderLeft: "1px solid rgba(255,255,255,0.06)", borderRight: "1px solid rgba(255,255,255,0.06)" }} />

      {/* Signal 1 */}
      <div style={{ position: "absolute", top: "30%", left: "31%" }}>
        <TrafficSignal state={signalState} showAmbulanceMsg={nearSignal1} />
      </div>
      {/* Signal 2 */}
      <div style={{ position: "absolute", top: "30%", left: "60%" }}>
        <TrafficSignal state={signalState} showAmbulanceMsg={nearSignal2} />
      </div>

      {/* Users */}
      {users.map((u) => (
        <div key={u.id} style={{
          position: "absolute", width: 9, height: 9,
          background: "#3b82f6", borderRadius: "50%",
          left: `${u.x}%`, top: `${u.y}%`,
          boxShadow: "0 0 6px rgba(59,130,246,0.8)",
          transition: "left 0.2s, top 0.2s"
        }} />
      ))}

      {/* Ambulance — moves LEFT to RIGHT, flipped so it faces right */}
      {emergencyActive && (
        <div style={{
          position: "absolute",
          top: "47%",
          left: `${ambulanceX}%`,
          fontSize: 20,
          transform: "scaleX(-1)", // ← flip so ambulance faces the direction of travel (right)
          transition: "left 0.5s linear",
          zIndex: 10,
          filter: "drop-shadow(0 0 6px rgba(255,77,77,0.8))"
        }}>🚑</div>
      )}

      {/* Accident marker */}
      {accidentDetected && (
        <div style={{
          position: "absolute", top: "44%", left: "50%",
          transform: "translateX(-50%)",
          fontSize: 22, zIndex: 11,
          animation: "pulse 0.8s infinite"
        }}>💥</div>
      )}

      {/* Legend */}
      <div style={{
        position: "absolute", top: 12, right: 12,
        background: "rgba(0,0,0,0.6)", border: "1px solid #1e2a38",
        borderRadius: 8, padding: "8px 12px",
        display: "flex", flexDirection: "column", gap: 5
      }}>
        {[["#3b82f6", "Users"], ["🚑", "Ambulance", true], ["#ff4d4d", "Signal"]].map(([c, label, isEmoji]) => (
          <div key={label} style={{ display: "flex", alignItems: "center", gap: 6 }}>
            {isEmoji
              ? <span style={{ fontSize: 12 }}>{c}</span>
              : <div style={{ width: 8, height: 8, borderRadius: "50%", background: c }} />}
            <span style={{ color: "#94a3b8", fontSize: 11 }}>{label}</span>
          </div>
        ))}
      </div>

      {/* Crowd alert */}
      {crowded && !accidentDetected && (
        <div style={{
          position: "absolute", bottom: 12, left: 12,
          background: "rgba(255,77,77,0.15)", border: "1px solid rgba(255,77,77,0.4)",
          padding: "6px 12px", borderRadius: 6,
          color: "#ff4d4d", fontSize: 12, fontWeight: 600
        }}>
          🚔 High congestion detected — Police notified
        </div>
      )}

      {/* Accident alert banner inside map */}
      {accidentDetected && (
        <div style={{
          position: "absolute", bottom: 12, left: 12,
          background: "rgba(255,140,0,0.15)", border: "1px solid rgba(255,140,0,0.5)",
          padding: "6px 14px", borderRadius: 6,
          color: "#ff8c00", fontSize: 12, fontWeight: 700,
          animation: "pulse 1s infinite"
        }}>
          ⚠️ Accident detected — Please wait, emergency services en route
        </div>
      )}
    </div>
  );
}

// ── Route Comparison ──────────────────────────────────────────────────────────
const routes = [
  { name: "Route A — Highway",     time: "12 min", congestion: "Low",    color: "#27c93f", percent: 25 },
  { name: "Route B — Main Street", time: "22 min", congestion: "High",   color: "#ff4d4d", percent: 85 },
  { name: "Route C — Ring Road",   time: "17 min", congestion: "Medium", color: "#ffbd2e", percent: 55 },
];

function RouteComparison() {
  return (
    <div style={{ background: "#0d1117", border: "1px solid #1e2a38", borderRadius: 12, padding: 20 }}>
      <h3 style={{ color: "#fff", fontSize: 15, fontWeight: 700, margin: "0 0 18px 0" }}>🗺️ Route Comparison</h3>
      {routes.map((r) => (
        <div key={r.name} style={{ marginBottom: 16 }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
            <span style={{ color: "#cbd5e1", fontSize: 13 }}>{r.name}</span>
            <div style={{ display: "flex", gap: 10 }}>
              <span style={{ color: "#64748b", fontSize: 12 }}>{r.time}</span>
              <span style={{ color: r.color, fontSize: 12, fontWeight: 700 }}>{r.congestion}</span>
            </div>
          </div>
          <div style={{ height: 6, background: "#1e2a38", borderRadius: 4, overflow: "hidden" }}>
            <div style={{ height: "100%", width: `${r.percent}%`, background: r.color, boxShadow: `0 0 8px ${r.color}`, borderRadius: 4, transition: "width 1s ease" }} />
          </div>
        </div>
      ))}
    </div>
  );
}

// ── System Status ─────────────────────────────────────────────────────────────
function SystemStatus({ emergencyActive, signalState, isCrowded, policeAlerted, accidentDetected }) {
  return (
    <div style={{ background: "#0d1117", border: "1px solid #1e2a38", borderRadius: 12, padding: 20 }}>
      <h3 style={{ color: "#fff", fontSize: 15, fontWeight: 700, margin: "0 0 16px 0" }}>🖥️ System Status</h3>
      {[
        ["Active Users",   "8 tracked",                                                        "#3b82f6"],
        ["Crowd Status",   isCrowded ? "Congested" : "Normal",                                 isCrowded ? "#ff4d4d" : "#27c93f"],
        ["Police Status",  policeAlerted || isCrowded ? "Alerted" : "Standby",                policeAlerted || isCrowded ? "#3b82f6" : "#64748b"],
        ["Accident",       accidentDetected ? "DETECTED" : "None",                             accidentDetected ? "#ff8c00" : "#27c93f"],
        ["Signal Mode",    emergencyActive ? "Emergency" : "Normal Cycle",                     emergencyActive ? "#ff4d4d" : "#ffbd2e"],
        ["Emergency",      emergencyActive ? "ACTIVE" : "Standby",                             emergencyActive ? "#ff4d4d" : "#27c93f"],
      ].map(([label, value, color]) => (
        <div key={label} style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: "1px solid #0f172a" }}>
          <span style={{ color: "#64748b", fontSize: 13 }}>{label}</span>
          <span style={{ color, fontSize: 13, fontWeight: 700 }}>{value}</span>
        </div>
      ))}

      {/* Mini traffic light */}
      <div style={{ display: "flex", justifyContent: "center", marginTop: 18 }}>
        <div style={{ background: "#111", borderRadius: 8, padding: "10px 8px", display: "flex", flexDirection: "column", gap: 5, border: "1px solid #1e2a38" }}>
          {["red", "amber", "green"].map((c) => {
            const colors = { red: "#ff4d4d", amber: "#ffbd2e", green: "#27c93f" };
            const active = emergencyActive ? c === "green" : signalState === c;
            return (
              <div key={c} style={{
                width: 18, height: 18, borderRadius: "50%",
                background: active ? colors[c] : "#1a1a1a",
                boxShadow: active ? `0 0 12px ${colors[c]}` : "none",
                transition: "all 0.3s"
              }} />
            );
          })}
        </div>
      </div>

      {/* Mock API */}
      <div style={{ marginTop: 18 }}>
        <div style={{ color: "#475569", fontSize: 11, marginBottom: 8 }}>API Endpoints (Mock)</div>
        {[
          ["/api/users → 8 locations", "#3b82f6"],
          ["/api/ambulance → standby", "#ffbd2e"],
          ["/api/alerts → 3 active",   "#ff4d4d"],
        ].map(([text, color]) => (
          <div key={text} style={{ color, fontSize: 11, marginBottom: 4, fontFamily: "monospace" }}>{text}</div>
        ))}
      </div>
    </div>
  );
}

// ── keyframe CSS ──────────────────────────────────────────────────────────────
const toastCSS = `
@keyframes slideIn {
  from { opacity: 0; transform: translateX(40px); }
  to   { opacity: 1; transform: translateX(0); }
}
@keyframes pulse {
  0%, 100% { opacity: 1; }
  50%       { opacity: 0.5; }
}
`;

// ── Main TrackingPage ─────────────────────────────────────────────────────────
export default function TrackingPage() {

  const [backendUsers, setBackendUsers] = useState([]);
  const [backendAlerts, setBackendAlerts] = useState([]);
  const [emergencyActive,  setEmergencyActive]  = useState(false);
  const [policeAlerted,    setPoliceAlerted]    = useState(false);
  const [ambulanceX,       setAmbulanceX]       = useState(0);
  const [signalState,      setSignalState]      = useState("red");
  const [livePulse,        setLivePulse]        = useState(true);
  const [toasts,           setToasts]           = useState([]);
  const [isCrowded,        setIsCrowded]        = useState(false);
  const [accidentDetected, setAccidentDetected] = useState(false);

  
    const sendAlert = (type, message) => {
    fetch(`${API}/alerts/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ type, message, is_active: true }),
    })
    .then(res => res.json())
    .then(data => console.log('Alert saved:', data))
    .catch(err => console.error('Error:', err));
  };

   useEffect(() => {
    fetch(`${API}/alerts/`)
      .then(res => res.json())
      .then(data => console.log('Alerts from DB:', data))
      .catch(err => console.error('Django not reachable:', err));
  }, []);

  // Refs to prevent duplicate toasts
  const crowdToastSent    = useRef(false);
  const accidentToastSent = useRef(false);

  const addToast = useCallback((message, icon, type, duration = 5000) => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, icon, type }]);
    setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== id)), duration);
  }, []);

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  // ── Crowd → auto police toast ──
  const handleCrowdChange = useCallback((crowded) => {
    setIsCrowded(crowded);
  }, []);

  useEffect(() => {
    if (isCrowded && !crowdToastSent.current) {
      crowdToastSent.current = true;
      addToast("High congestion detected! Police have been automatically notified.", "🚔", "police", 6000);
      setPoliceAlerted(true);
    }
    if (!isCrowded) {
      crowdToastSent.current = false;
      setPoliceAlerted(false);
    }
  }, [isCrowded, addToast]);

  // ── Ambulance movement (left → right) ──
  useEffect(() => {
    if (!emergencyActive) { setAmbulanceX(0); return; }
    const iv = setInterval(() => {
      setAmbulanceX((p) => {
        if (p >= 92) { return 0; } // loop back
        return p + 3;
      });
    }, 500);
    return () => clearInterval(iv);
  }, [emergencyActive]);

  // ── Accident detection: triggers randomly while emergency is active ──
  useEffect(() => {
    if (!emergencyActive) { setAccidentDetected(false); accidentToastSent.current = false; return; }
    // Simulate accident after 4–8 seconds of emergency mode
    const delay = 4000 + Math.random() * 4000;
    const timer = setTimeout(() => {
      if (!accidentToastSent.current) {
        accidentToastSent.current = true;
        setAccidentDetected(true);
        addToast("⚠️ Accident detected on route! Please wait — emergency services are en route.", "💥", "accident", 8000);
      }
    }, delay);
    return () => clearTimeout(timer);
  }, [emergencyActive, addToast]);

  // ── Signal cycle ──
  useEffect(() => {
    if (emergencyActive) { setSignalState("green"); return; }
    const cycle = ["red", "amber", "green"];
    let idx = 0;
    const iv = setInterval(() => { idx = (idx + 1) % 3; setSignalState(cycle[idx]); }, 1800);
    return () => clearInterval(iv);
  }, [emergencyActive]);

  // ── Live pulse blink ──
  useEffect(() => {
    const iv = setInterval(() => setLivePulse((p) => !p), 900);
    return () => clearInterval(iv);
  }, []);

  // ── Manual button handlers ──
  const handlePoliceAlert = () => {
    setPoliceAlerted((p) => {
      const next = !p;

      sendAlert('police',
        next ? 'Police alert manually activated!'
             : 'Police alert deactivated.'
      );

      addToast(
        next ? 'Police alert manually activated! Officers have been notified.'
             : 'Police alert deactivated.',
        '🚔', 'police', next ? 5000 : 3000
      );
      return next;
    });
  };

 const handleEmergency = () => {
    setEmergencyActive((p) => {
      const next = !p;

      // ← ADD THESE TWO (save to Django)
      sendAlert('emergency',
        next ? 'Emergency mode activated! All signals turning green.'
             : 'Emergency mode deactivated.'
      );
      fetch(`${API}/ambulance/toggle/`, { method: 'POST' })
        .catch(err => console.error('Ambulance toggle error:', err));

      // your existing toast code stays the same
      addToast(
        next ? 'Emergency mode activated! All signals turning green.'
             : 'Emergency mode deactivated. Resuming normal signal cycle.',
        next ? '🚑' : '✅',
        next ? 'emergency' : 'success',
        next ? 5000 : 3000
      );
      if (!next) { setAccidentDetected(false); accidentToastSent.current = false; }
      return next;
    });
  };

  const gridBg = {
    backgroundImage: `
      linear-gradient(rgba(0,255,127,0.03) 1px, transparent 1px),
      linear-gradient(90deg, rgba(0,255,127,0.03) 1px, transparent 1px)
    `,
    backgroundSize: "40px 40px",
  };

  return (
    <>
      <style>{toastCSS}</style>
      <ToastContainer toasts={toasts} onRemove={removeToast} />

      <div style={{ minHeight: "100vh", background: "#070b10", fontFamily: "'Inter', sans-serif", color: "#fff", ...gridBg }}>

        {/* Navbar */}
        <nav style={{
          display: "flex", justifyContent: "space-between", alignItems: "center",
          padding: "14px 28px", borderBottom: "1px solid #1e2a38",
          background: "#070b10", position: "sticky", top: 0, zIndex: 100
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{ fontSize: 20 }}>🚦</span>
            <span style={{ fontWeight: 800, fontSize: 15, letterSpacing: 1 }}>PulseTraffic</span>
          </div>
          <div style={{
            display: "flex", alignItems: "center", gap: 6,
            background: "#0d1a12", border: "1px solid #27c93f",
            borderRadius: 20, padding: "5px 12px"
          }}>
            <div style={{
              width: 7, height: 7, borderRadius: "50%",
              background: livePulse ? "#27c93f" : "#0d4a1e",
              boxShadow: livePulse ? "0 0 8px #27c93f" : "none",
              transition: "all 0.3s"
            }} />
            <span style={{ color: "#27c93f", fontSize: 12, fontWeight: 700 }}>LIVE</span>
          </div>
        </nav>

        {/* Content */}
        <div style={{ padding: "24px 28px", maxWidth: 1100, margin: "0 auto" }}>

          {/* Header row */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
            <h1 style={{ fontSize: 22, fontWeight: 800, margin: 0 }}>Traffic Dashboard</h1>
            <div style={{ display: "flex", gap: 10 }}>
              <button onClick={handlePoliceAlert} style={{
                background: policeAlerted || isCrowded ? "rgba(59,130,246,0.2)" : "transparent",
                border: `1px solid ${policeAlerted || isCrowded ? "#3b82f6" : "#2a3a4a"}`,
                color: "#3b82f6", padding: "8px 16px", borderRadius: 8,
                cursor: "pointer", fontSize: 13, fontWeight: 600, transition: "all 0.2s",
                boxShadow: isCrowded ? "0 0 12px rgba(59,130,246,0.3)" : "none"
              }}>🚔 Police Alert{isCrowded ? " ●" : ""}</button>
              <button onClick={handleEmergency} style={{
                background: emergencyActive ? "rgba(255,77,77,0.2)" : "transparent",
                border: `1px solid ${emergencyActive ? "#ff4d4d" : "#2a3a4a"}`,
                color: "#ff4d4d", padding: "8px 16px", borderRadius: 8,
                cursor: "pointer", fontSize: 13, fontWeight: 600, transition: "all 0.2s"
              }}>🚨 Emergency Mode</button>
            </div>
          </div>

          {/* Map */}
          <div style={{
            background: "#0d1117",
            border: `1px solid ${accidentDetected ? "#ff8c0044" : isCrowded ? "#3b82f644" : "#1e2a38"}`,
            borderRadius: 12, overflow: "hidden", height: 500, marginBottom: 20,
            transition: "border-color 0.3s"
          }}>
            <SimulatedMap
              emergencyActive={emergencyActive}
              ambulanceX={ambulanceX}
              onCrowdChange={handleCrowdChange}
              accidentDetected={accidentDetected}
            />
          </div>

          {/* Bottom row */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 340px", gap: 20 }}>
            <RouteComparison />
            <SystemStatus
              emergencyActive={emergencyActive}
              signalState={signalState}
              isCrowded={isCrowded}
              policeAlerted={policeAlerted}
              accidentDetected={accidentDetected}
            />
          </div>
        </div>
      </div>
    </>
  );
}