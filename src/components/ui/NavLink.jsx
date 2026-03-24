import { NavLink as RouterNavLink } from "react-router-dom";

const NavLink = ({ to, children }) => {
  return (
    <RouterNavLink
      to={to}
      style={({ isActive }) => ({
        textDecoration: "none",
        padding: "8px 12px",
        borderRadius: "6px",
        color: isActive ? "white" : "#333",
        background: isActive ? "#007bff" : "transparent",
        fontWeight: "bold",
      })}
    >
      {children}
    </RouterNavLink>
  );
};

export default NavLink;