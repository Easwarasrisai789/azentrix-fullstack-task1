import { useEffect, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

import {
  FaHome,
  FaWallet,
  FaChartPie,
  FaCog,
  FaSignOutAlt,
} from "react-icons/fa";

import { 
  FaClockRotateLeft,
  FaCircleQuestion,
  FaBars,
  FaXmark
} from "react-icons/fa6"; 

const Sidebar = () => {
  const navigate = useNavigate();
  const { logoutUser } = useAuth();
  
  // Responsive Layout Window State Trackers
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
      if (window.innerWidth > 768) setIsMobileMenuOpen(false); // Auto-close drawer overlay on scale up
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleLogout = async () => {
    try {
      await logoutUser();
      navigate("/login");
    } catch (error) {
      alert(error.message);
    }
  };

  const isMobile = windowWidth <= 768;

  // --- REUSABLE STYLE GENERATORS ---
  const getNavLinkStyle = (isActive) => ({
    display: "block",
    textDecoration: "none",
    background: isActive ? "#2563eb" : "transparent",
    color: isActive ? "#ffffff" : "#94a3b8",
    borderLeft: !isMobile && isActive ? "4px solid #ffffff" : "4px solid transparent",
    borderBottom: isMobile && isActive ? "3px solid #ffffff" : "3px solid transparent",
    padding: isMobile ? "12px 16px" : "16px 24px",
    transition: "all 0.15s ease",
    boxSizing: "border-box"
  });

  const menuItems = [
    { to: "/dashboard", label: "Dashboard", icon: <FaHome style={{ fontSize: "18px" }} /> },
    { to: "/transactions", label: "Transactions", icon: <FaWallet style={{ fontSize: "18px" }} /> },
    { to: "/transaction-history", label: "History", icon: <FaClockRotateLeft style={{ fontSize: "18px" }} /> },
    { to: "/analytics", label: "Analytics", icon: <FaChartPie style={{ fontSize: "18px" }} /> },
    { to: "/settings", label: "Settings", icon: <FaCog style={{ fontSize: "18px" }} /> },
    { to: "/help", label: "Help Center", icon: <FaCircleQuestion style={{ fontSize: "18px" }} /> },
  ];

  // ==========================================
  // 📱 MOBILE TOPBAR & DRAWER LAYOUT
  // ==========================================
  if (isMobile) {
    return (
      <>
        {/* Core Top Fixed Navigation Row Strip */}
        <div
          style={{
            width: "100%",
            height: "64px",
            background: "#0f172a",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "0 20px",
            boxSizing: "border-box",
            borderBottom: "1px solid #1e293b",
            position: "fixed",
            top: 0,
            left: 0,
            zIndex: 1000,
            boxShadow: "0 4px 20px rgba(15, 23, 42, 0.15)"
          }}
        >
          <h2 style={{ color: "#ffffff", margin: 0, fontSize: "20px", fontWeight: "800", letterSpacing: "-0.5px" }}>
            <span style={{ color: "#2563eb" }}>Fin</span>Vista
          </h2>
          
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            style={{ background: "transparent", border: "none", color: "#ffffff", cursor: "pointer", fontSize: "22px", display: "flex", alignItems: "center" }}
          >
            {isMobileMenuOpen ? <FaXmark /> : <FaBars />}
          </button>
        </div>

        {/* Prevent structural content under-clipping by adding a 64px spacer element layout */}
        <div style={{ height: "64px", width: "100%" }} />

        {/* Mobile Slide-Down Overlay Dropdown Drawer */}
        {isMobileMenuOpen && (
          <div
            style={{
              position: "fixed",
              top: "64px",
              left: 0,
              width: "100%",
              background: "#0f172a",
              borderBottom: "2px solid #1e293b",
              zIndex: 999,
              boxShadow: "0 10px 25px rgba(0,0,0,0.3)",
              boxSizing: "border-box"
            }}
          >
            <ul style={{ listStyle: "none", padding: "12px 0", margin: 0, display: "flex", flexDirection: "column", gap: "2px" }}>
              {menuItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={() => setIsMobileMenuOpen(false)}
                  style={({ isActive }) => getNavLinkStyle(isActive)}
                >
                  <li style={{ display: "flex", alignItems: "center", gap: "14px", fontSize: "14px", fontWeight: "600" }}>
                    {item.icon}
                    <span>{item.label}</span>
                  </li>
                </NavLink>
              ))}
              
              {/* Mobile Logout Row */}
              <div
                onClick={() => { setIsMobileMenuOpen(false); handleLogout(); }}
                style={{ padding: "14px 16px", color: "#ef4444", fontWeight: "700", fontSize: "14px", display: "flex", alignItems: "center", gap: "14px", cursor: "pointer", borderTop: "1px solid #1e293b", marginTop: "8px" }}
              >
                <FaSignOutAlt style={{ fontSize: "18px" }} />
                <span>Logout</span>
              </div>
            </ul>
          </div>
        )}
      </>
    );
  }

  // ==========================================
  // 💻 DESKTOP ANCHORED SIDEBAR LAYOUT
  // ==========================================
  return (
    <div
      className="sidebar"
      style={{
        width: "260px",
        background: "#0f172a",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        borderRight: "1px solid #1e293b",
        boxShadow: "4px 0 24px rgba(15, 23, 42, 0.15)",
        position: "sticky",
        top: 0,
        height: "100vh",
        boxSizing: "border-box",
      }}
    >
      {/* LOGO BOX BRANDING */}
      <div className="sidebar-top" style={{ padding: "32px 24px", borderBottom: "1px solid #1e293b" }}>
        <h2 style={{ color: "#ffffff", margin: 0, fontSize: "22px", fontWeight: "800", letterSpacing: "-0.5px" }}>
          <span style={{ color: "#2563eb" }}>Fin</span>Vista
        </h2>
      </div>

      {/* NAVIGATION CHANNEL LINKS */}
      <ul
        className="sidebar-menu"
        style={{
          listStyle: "none",
          padding: "24px 0",
          margin: 0,
          display: "flex",
          flexDirection: "column",
          gap: "4px",
        }}
      >
        {menuItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            style={({ isActive }) => getNavLinkStyle(isActive)}
          >
            <li style={{ display: "flex", alignItems: "center", gap: "16px", fontSize: "15px", fontWeight: "600" }}>
              {item.icon}
              <span>{item.label}</span>
            </li>
          </NavLink>
        ))}
      </ul>

      {/* DESKTOP LOGOUT ACTION BUTTON */}
      <div
        className="logout-btn"
        onClick={handleLogout}
        style={{
          marginTop: "auto",
          padding: "24px",
          borderTop: "1px solid #1e293b",
          display: "flex",
          alignItems: "center",
          gap: "16px",
          color: "#ef4444",
          cursor: "pointer",
          fontSize: "15px",
          fontWeight: "700",
          transition: "background 0.2s ease",
        }}
        onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(239, 68, 68, 0.08)")}
        onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
      >
        <FaSignOutAlt style={{ fontSize: "18px" }} />
        <span>Logout</span>
      </div>
    </div>
  );
};

export default Sidebar;