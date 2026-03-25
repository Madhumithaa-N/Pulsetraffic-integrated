import { useEffect, useState } from "react";
import { getUsers } from '../../utils/api';

useEffect(() => {
  getUsers().then(data => setUsers(data));
}, []);

const AlertPopup = ({ message, type, visible, onClose }) => {
  const [show, setShow] = useState(false);

  const styles = {
    traffic: { border: "2px solid orange", background: "rgba(255,165,0,0.1)" },
    ambulance: { border: "2px solid red", background: "rgba(255,0,0,0.1)" },
    police: { border: "2px solid blue", background: "rgba(0,0,255,0.1)" },
  };

  const icons = {
    traffic: "🚦",
    ambulance: "🚑",
    police: "🚔",
  };

  useEffect(() => {
    if (visible) {
      setShow(true);

      const timer = setTimeout(() => {
        setShow(false);
        setTimeout(onClose, 300);
      }, 4000);

      return () => clearTimeout(timer);
    }
  }, [visible]);

  if (!visible && !show) return null;

  return (
    <div
      style={{
        position: "fixed",
        top: "20px",
        right: "20px",
        zIndex: 1000,
        maxWidth: "300px",
        padding: "15px",
        borderRadius: "10px",
        backdropFilter: "blur(5px)",
        transition: "all 0.3s",
        transform: show ? "translateX(0)" : "translateX(50px)",
        opacity: show ? 1 : 0,
        ...styles[type],
      }}
    >
      <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
        <span style={{ fontSize: "20px" }}>{icons[type]}</span>

        <div style={{ flex: 1 }}>
          <p style={{ fontSize: "14px", fontWeight: "bold" }}>{message}</p>
        </div>

        <button
          onClick={() => {
            setShow(false);
            setTimeout(onClose, 300);
          }}
          style={{
            border: "none",
            background: "transparent",
            fontSize: "18px",
            cursor: "pointer",
          }}
        >
          ×
        </button>
      </div>
    </div>
  );
};

export default AlertPopup;