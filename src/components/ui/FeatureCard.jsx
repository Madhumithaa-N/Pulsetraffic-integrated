const FeatureCard = ({ icon, title, description, color, delay = 0 }) => {
  const colors = {
    green: {
      border: "2px solid green",
      background: "rgba(0,255,0,0.1)",
      color: "green",
    },
    amber: {
      border: "2px solid orange",
      background: "rgba(255,165,0,0.1)",
      color: "orange",
    },
    red: {
      border: "2px solid red",
      background: "rgba(255,0,0,0.1)",
      color: "red",
    },
    blue: {
      border: "2px solid blue",
      background: "rgba(0,0,255,0.1)",
      color: "blue",
    },
  };

  return (
    <div
      style={{
        ...colors[color],
        padding: "20px",
        borderRadius: "12px",
        margin: "10px",
        transition: "0.3s",
        opacity: 0,
        animation: "fadeIn 0.5s forwards",
        animationDelay: `${delay}ms`,
      }}
      onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
      onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
    >
      <div style={{ fontSize: "30px", marginBottom: "10px", color: colors[color].color }}>
        {icon}
      </div>

      <h3 style={{ fontSize: "18px", fontWeight: "bold", marginBottom: "5px" }}>
        {title}
      </h3>

      <p style={{ fontSize: "14px", color: "#555" }}>{description}</p>
    </div>
  );
};

export default FeatureCard;