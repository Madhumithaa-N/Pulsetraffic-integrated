const routes = [
  { name: "Route A — Highway", time: "12 min", congestion: "Low", color: "green", percent: 25 },
  { name: "Route B — Main Street", time: "22 min", congestion: "High", color: "red", percent: 85 },
  { name: "Route C — Ring Road", time: "17 min", congestion: "Medium", color: "orange", percent: 55 },
];

const RouteComparison = () => {
  return (
    <div
      style={{
        border: "1px solid #ccc",
        borderRadius: "10px",
        padding: "20px",
        marginTop: "20px",
      }}
    >
      <h3 style={{ fontSize: "18px", fontWeight: "bold", marginBottom: "15px" }}>
        🛣️ Route Comparison
      </h3>

      {routes.map((route) => (
        <div key={route.name} style={{ marginBottom: "15px" }}>
          {/* Top row */}
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <span style={{ fontWeight: "bold" }}>{route.name}</span>

            <div style={{ display: "flex", gap: "10px" }}>
              <span style={{ fontSize: "12px" }}>{route.time}</span>
              <span style={{ fontSize: "12px", color: route.color }}>
                {route.congestion}
              </span>
            </div>
          </div>

          {/* Progress bar */}
          <div
            style={{
              height: "8px",
              background: "#eee",
              borderRadius: "5px",
              marginTop: "5px",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                height: "100%",
                width: `${route.percent}%`,
                background: route.color,
                transition: "width 1s",
              }}
            />
          </div>
        </div>
      ))}
    </div>
  );
};

export default RouteComparison;