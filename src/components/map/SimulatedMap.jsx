import { useState, useEffect } from "react";

// Simple Traffic Signal (no external component)
function TrafficSignal({ active }) {
  const colors = {
    red: "red",
    green: "green",
    amber: "orange",
  };

  return (
    <div style={{ width: 20, height: 20, background: colors[active], borderRadius: "50%" }} />
  );
}

const SimulatedMap = ({ emergencyActive, ambulanceX }) => {
  // Initial users
  const createUsers = () =>
    Array.from({ length: 8 }, (_, i) => ({
      id: i,
      x: 10 + Math.random() * 75,
      y: 10 + Math.random() * 75,
      dx: (Math.random() - 0.5) * 2,
      dy: (Math.random() - 0.5) * 2,
    }));

  const [users, setUsers] = useState(createUsers());
  const [signalState, setSignalState] = useState("red");

  // Move users
  useEffect(() => {
    const interval = setInterval(() => {
      setUsers((prev) =>
        prev.map((u) => {
          let nx = u.x + u.dx;
          let ny = u.y + u.dy;
          let ndx = u.dx;
          let ndy = u.dy;

          if (nx < 5 || nx > 90) ndx = -ndx;
          if (ny < 5 || ny > 90) ndy = -ndy;

          return { ...u, x: nx, y: ny, dx: ndx, dy: ndy };
        })
      );
    }, 200);

    return () => clearInterval(interval);
  }, []);

  // Signal logic
  useEffect(() => {
    if (emergencyActive) {
      setSignalState("green");
      return;
    }

    const cycle = ["red", "amber", "green"];
    let idx = 0;

    const interval = setInterval(() => {
      idx = (idx + 1) % cycle.length;
      setSignalState(cycle[idx]);
    }, 1500);

    return () => clearInterval(interval);
  }, [emergencyActive]);

  // Crowd detection
  const crowded = users.some((a) =>
    users.some((b) => a.id !== b.id && Math.abs(a.x - b.x) < 8 && Math.abs(a.y - b.y) < 8)
  );

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "400px",
        border: "1px solid #ccc",
        borderRadius: "10px",
        overflow: "hidden",
        background: "#f5f5f5",
      }}
    >
      {/* Roads */}
      <div style={{ position: "absolute", top: "50%", left: 0, right: 0, height: "30px", background: "#ddd", transform: "translateY(-50%)" }} />
      <div style={{ position: "absolute", left: "30%", top: 0, bottom: 0, width: "30px", background: "#ddd" }} />
      <div style={{ position: "absolute", left: "60%", top: 0, bottom: 0, width: "30px", background: "#ddd" }} />

      {/* Signals */}
      <div style={{ position: "absolute", top: "45%", left: "30%" }}>
        <TrafficSignal active={signalState} />
      </div>
      <div style={{ position: "absolute", top: "45%", left: "60%" }}>
        <TrafficSignal active={signalState} />
      </div>

      {/* Users */}
      {users.map((u) => (
        <div
          key={u.id}
          style={{
            position: "absolute",
            width: "8px",
            height: "8px",
            background: "blue",
            borderRadius: "50%",
            left: `${u.x}%`,
            top: `${u.y}%`,
          }}
        />
      ))}

      {/* Ambulance */}
      {emergencyActive && (
        <div
          style={{
            position: "absolute",
            top: "48%",
            left: `${ambulanceX}%`,
            fontSize: "20px",
          }}
        >
          🚑
        </div>
      )}

      {/* Crowd alert */}
      {crowded && (
        <div
          style={{
            position: "absolute",
            bottom: "10px",
            left: "10px",
            background: "rgba(255,0,0,0.2)",
            padding: "5px 10px",
            borderRadius: "5px",
            color: "red",
            fontSize: "12px",
          }}
        >
          🚔 High congestion detected — Police notified
        </div>
      )}
    </div>
  );
};

export default SimulatedMap;