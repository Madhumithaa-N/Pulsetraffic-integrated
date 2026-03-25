import { getUsers } from '../../utils/api';

useEffect(() => {
  getUsers().then(data => setUsers(data));
}, []);

const TrafficSignal = ({ active, size = "md" }) => {
  const circleSize = size === "sm" ? 12 : 18;

  const getStyle = (color, isActive) => ({
    width: `${circleSize}px`,
    height: `${circleSize}px`,
    borderRadius: "50%",
    background: isActive ? color : "#ddd",
    boxShadow: isActive ? `0 0 10px ${color}` : "none",
    transition: "all 0.3s",
  });

  return (
    <div
      style={{
        background: "#222",
        padding: "8px",
        borderRadius: "20px",
        display: "flex",
        flexDirection: "column",
        gap: "6px",
        alignItems: "center",
      }}
    >
      <div style={getStyle("red", active === "red")} />
      <div style={getStyle("orange", active === "amber")} />
      <div style={getStyle("green", active === "green")} />
    </div>
  );
};

export default TrafficSignal;