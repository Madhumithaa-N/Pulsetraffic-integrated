import React, { useState, useEffect } from "react";
import { trafficAPI } from "../services/api";
import { useTraffic } from "../context/TrafficContext";

const severityStyle = {
  critical: { borderLeft: "4px solid #ef4444", background: "rgba(239,68,68,0.08)" },
  high:     { borderLeft: "4px solid #f97316", background: "rgba(249,115,22,0.08)" },
  moderate: { borderLeft: "4px solid #eab308", background: "rgba(234,179,8,0.08)"  },
  low:      { borderLeft: "4px solid #22c55e", background: "rgba(34,197,94,0.08)"  },
};

const badgeStyle = {
  critical: { background: "rgba(239,68,68,0.2)",  color: "#fca5a5" },
  high:     { background: "rgba(249,115,22,0.2)", color: "#fdba74" },
  moderate: { background: "rgba(234,179,8,0.2)",  color: "#fde047" },
  low:      { background: "rgba(34,197,94,0.2)",  color: "#86efac" },
};

export default function AlertCenter() {
  const { alerts, resolveAlert } = useTraffic();
  const active   = alerts.filter((a) => !a.resolved);
  const resolved = alerts.filter((a) => a.resolved);

  return (
    <div style={{ padding: "0" }}>
      <h2 style={{ color: "#00ff7f", fontSize: "1.8rem", fontWeight: 800, marginBottom: "1.5rem" }}>
        🚨 Alert Center
      </h2>

      {/* Active Alerts */}
      <p style={{ color: "#aaa", fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "0.75rem" }}>
        Active ({active.length})
      </p>

      <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem", marginBottom: "2rem" }}>
        {active.length === 0 && (
          <p style={{ color: "#555", fontSize: "0.9rem" }}>No active alerts 🎉</p>
        )}
        {active.map((a) => (
          <div key={a.id} style={{
            display: "flex", alignItems: "center", justifyContent: "space-between",
            padding: "1rem 1.25rem", borderRadius: "12px",
            border: "1px solid rgba(255,255,255,0.07)",
            ...severityStyle[a.severity],
          }}>
            <div style={{ flex: 1 }}>
              <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "0.4rem" }}>
                <span style={{ color: "#fff", fontWeight: 600, fontSize: "0.95rem" }}>{a.zone}</span>
                <span style={{ fontSize: "0.7rem", padding: "2px 10px", borderRadius: "99px", fontWeight: 600, ...badgeStyle[a.severity] }}>
                  {a.severity}
                </span>
              </div>
              <p style={{ color: "#ccc", fontSize: "0.85rem", margin: 0 }}>{a.message}</p>
              <p style={{ color: "#555", fontSize: "0.75rem", marginTop: "0.3rem" }}>{a.time}</p>
            </div>
            <button
              onClick={() => resolveAlert(a.id)}
              style={{
                marginLeft: "1rem", padding: "0.5rem 1rem", borderRadius: "8px",
                background: "rgba(0,255,127,0.1)", border: "1px solid rgba(0,255,127,0.3)",
                color: "#00ff7f", cursor: "pointer", fontSize: "0.8rem", whiteSpace: "nowrap",
                transition: "all 0.2s",
              }}
              onMouseOver={(e) => e.target.style.background = "rgba(0,255,127,0.2)"}
              onMouseOut={(e) => e.target.style.background = "rgba(0,255,127,0.1)"}
            >
              ✓ Resolve
            </button>
          </div>
        ))}
      </div>

      {/* Resolved Alerts */}
      <p style={{ color: "#aaa", fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "0.75rem" }}>
        Resolved ({resolved.length})
      </p>
      <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
        {resolved.map((a) => (
          <div key={a.id} style={{
            display: "flex", alignItems: "center", justifyContent: "space-between",
            padding: "0.85rem 1.25rem", borderRadius: "12px",
            border: "1px solid rgba(255,255,255,0.05)",
            background: "rgba(255,255,255,0.02)", opacity: 0.5,
          }}>
            <div>
              <span style={{ color: "#fff", fontSize: "0.9rem" }}>{a.zone}</span>
              <p style={{ color: "#888", fontSize: "0.8rem", margin: "0.2rem 0 0" }}>{a.message}</p>
            </div>
            <span style={{ color: "#00ff7f", fontSize: "0.8rem" }}>✓ Resolved</span>
          </div>
        ))}
      </div>
    </div>
  );
}