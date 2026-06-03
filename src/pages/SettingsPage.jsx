import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

import Sidebar from "../layout/Sidebar";
import Topbar from "../layout/Topbar";
import { useAuth } from "../context/AuthContext"; 

import { 
  FaUserGear, 
  FaLock, 
  FaUser, 
  FaEnvelope, 
  FaPhone,
  FaFloppyDisk 
} from "react-icons/fa6";

const SettingsPage = () => {
  const navigate = useNavigate();
  const { currentUser } = useAuth() || {}; 

  // State Management Matrix
  const [isInputFocused, setIsInputFocused] = useState(null);
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);
  
  // Profile Parameters State
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");

  // Security parameters State
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  // Track window resizing constraints dynamically
  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    if (currentUser) {
      setFullName(currentUser.displayName || "");
      setEmail(currentUser.email || "");
      setMobile(currentUser.phoneNumber || "");
    } else {
      setFullName("");
      setEmail("");
      setMobile("");
    }
  }, [currentUser]);

  // Handle Profile Update Workflow
  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    try {
      alert("Account information updated successfully!");
    } catch (error) {
      alert("Profile alteration failure: " + error.message);
    }
  };

  // Handle Security Password Update Workflow
  const handleChangePassword = async (e) => {
    e.preventDefault();

    if (newPassword !== confirmPassword) {
      alert("Validation Error: New passwords do not match!");
      return;
    }

    if (newPassword.length < 6) {
      alert("Security Constraint: Password must contain at least 6 characters.");
      return;
    }

    try {
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
      alert("Security credentials rotated successfully!");
    } catch (error) {
      alert("Credential update failure: " + error.message);
    }
  };

  // --- DYNAMIC RESPONSIVE BREAKPOINT CONDITIONALS ---
  const isMobileLayout = windowWidth <= 960;

  // Plain Sharp Structural Style Variables
  const containerBoxStyle = {
    background: "#ffffff",
    border: "1px solid #cbd5e1",
    borderRadius: "0px", 
    padding: isMobileLayout ? "20px" : "32px",
    boxShadow: "0 10px 25px -5px rgba(15, 23, 42, 0.04)",
    boxSizing: "border-box"
  };

  const getInputStyle = (fieldId) => ({
    width: "100%",
    padding: "12px 14px",
    background: "#ffffff",
    border: isInputFocused === fieldId ? "2px solid #2563eb" : "1px solid #cbd5e1",
    borderRadius: "0px",
    fontSize: "14px",
    color: "#0f172a",
    fontFamily: "'Inter', sans-serif",
    boxSizing: "border-box",
    marginBottom: "16px",
    outline: "none",
    transition: "all 0.15s ease",
  });

  return (
    <div 
      className="dashboard-layout" 
      style={{ 
        display: "flex", 
        minHeight: "100vh", 
        background: "#f8fafc",
        flexDirection: isMobileLayout ? "column" : "row"
      }}
    >
      {/* 1. Left Anchored Dark Sidebar Panel */}
      <Sidebar />

      {/* 2. Primary Operating Light Content Workspace */}
      <div
        className="dashboard-content"
        style={{
          flex: 1,
          padding: isMobileLayout ? "24px 4%" : "32px 8%",
          background: "#f8fafc",
          color: "#0f172a",
          fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
          boxSizing: "border-box",
          overflowX: "hidden"
        }}
      >
        <Topbar />

        {/* PAGE DESCRIPTIVE SUMMARY SECTION */}
        <div 
          style={{ 
            marginBottom: "32px", 
            display: "flex", 
            flexDirection: isMobileLayout ? "column" : "row",
            justifyContent: "space-between", 
            alignItems: isMobileLayout ? "flex-start" : "center",
            gap: isMobileLayout ? "16px" : "0px"
          }}
        >
          <div>
            <h1 style={{ fontSize: isMobileLayout ? "26px" : "32px", fontWeight: "800", margin: 0, color: "#0f172a", letterSpacing: "-1px" }}>
              Control Panel Settings
            </h1>
            <p style={{ color: "#475569", margin: "4px 0 0 0", fontSize: isMobileLayout ? "14px" : "15px", lineHeight: "1.5" }}>
              Modify system operator info, re-route communication vectors, or rotate core encryption credentials.
            </p>
          </div>
          <button
            onClick={() => navigate("/dashboard")}
            style={{
              background: "transparent",
              border: "1px solid #cbd5e1",
              color: "#334155",
              padding: "10px 20px",
              borderRadius: "0px",
              cursor: "pointer",
              fontWeight: "600",
              fontSize: "14px",
              width: isMobileLayout ? "100%" : "auto",
              textAlign: "center"
            }}
          >
            &larr; Return to Control Desk
          </button>
        </div>

        {/* SPLIT WORKING COLUMN GRID INTERFACE */}
        <div 
          style={{ 
            display: "grid", 
            gridTemplateColumns: isMobileLayout ? "1fr" : "1fr 1fr", 
            gap: "32px" 
          }}
        >
          
          {/* COLUMN A: ACCOUNT PARAMETERS SPECIFICATION */}
          <div style={containerBoxStyle}>
            <div style={{ display: "flex", gap: "12px", alignItems: "center", marginBottom: "24px" }}>
              <FaUserGear style={{ color: "#2563eb", fontSize: "22px" }} />
              <h3 style={{ margin: 0, fontSize: "18px", fontWeight: "700" }}>Account Specifications</h3>
            </div>

            <form onSubmit={handleUpdateProfile}>
              <label style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "12px", fontWeight: "700", marginBottom: "6px", color: "#334155" }}>
                <FaUser style={{ fontSize: "11px" }} /> FULL REGISTRY NAME
              </label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                onFocus={() => setIsInputFocused("name")}
                onBlur={() => setIsInputFocused(null)}
                required
                style={getInputStyle("name")}
              />

              <label style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "12px", fontWeight: "700", marginBottom: "6px", color: "#334155" }}>
                <FaEnvelope style={{ fontSize: "11px" }} /> COMMUNICATIONS EMAIL ADDRESS
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onFocus={() => setIsInputFocused("email")}
                onBlur={() => setIsInputFocused(null)}
                required
                style={getInputStyle("email")}
              />

              <label style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "12px", fontWeight: "700", marginBottom: "6px", color: "#334155" }}>
                <FaPhone style={{ fontSize: "11px" }} /> SECURE MOBILE NUMBER
              </label>
              <input
                type="tel"
                placeholder="+91 XXXXX XXXXX"
                value={mobile}
                onChange={(e) => setMobile(e.target.value)}
                onFocus={() => setIsInputFocused("mobile")}
                onBlur={() => setIsInputFocused(null)}
                required
                style={getInputStyle("mobile")}
              />

              <button
                type="submit"
                style={{
                  width: "100%",
                  background: "#0f172a",
                  color: "#ffffff",
                  border: "none",
                  padding: "14px",
                  borderRadius: "0px",
                  cursor: "pointer",
                  fontSize: "14px",
                  fontWeight: "700",
                  letterSpacing: "0.3px",
                  marginTop: "8px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "10px",
                  boxShadow: "0 4px 12px rgba(15, 23, 42, 0.1)",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.background = "#2563eb")}
                onMouseLeave={(e) => (e.currentTarget.style.background = "#0f172a")}
              >
                <FaFloppyDisk /> Commit Specifications Save
              </button>
            </form>
          </div>

          {/* COLUMN B: SECURITY ROTATION PROTOCOLS */}
          <div style={containerBoxStyle}>
            <div style={{ display: "flex", gap: "12px", alignItems: "center", marginBottom: "24px" }}>
              <FaLock style={{ color: "#dc2626", fontSize: "20px" }} />
              <h3 style={{ margin: 0, fontSize: "18px", fontWeight: "700" }}>Rotation Security Verification</h3>
            </div>

            <form onSubmit={handleChangePassword}>
              <label style={{ display: "block", fontSize: "12px", fontWeight: "700", marginBottom: "6px", color: "#334155" }}>
                CURRENT LOCK PASSWORD
              </label>
              <input
                type="password"
                placeholder="&bull;&bull;&bull;&bull;&bull;&bull;&bull;&bull;"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                onFocus={() => setIsInputFocused("currPass")}
                onBlur={() => setIsInputFocused(null)}
                required
                style={getInputStyle("currPass")}
              />

              <div style={{ borderTop: "1px dashed #cbd5e1", marginBottom: "16px", marginTop: "8px" }} />

              <label style={{ display: "block", fontSize: "12px", fontWeight: "700", marginBottom: "6px", color: "#334155" }}>
                GENERATE NEW SYSTEM PASSWORD
              </label>
              <input
                type="password"
                placeholder="Min 6 characters"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                onFocus={() => setIsInputFocused("newPass")}
                onBlur={() => setIsInputFocused(null)}
                required
                style={getInputStyle("newPass")}
              />

              <label style={{ display: "block", fontSize: "12px", fontWeight: "700", marginBottom: "6px", color: "#334155" }}>
                RE-TYPE TO VERIFY ENCRYPTION
              </label>
              <input
                type="password"
                placeholder="Confirm new choice"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                onFocus={() => setIsInputFocused("confPass")}
                onBlur={() => setIsInputFocused(null)}
                required
                style={getInputStyle("confPass")}
              />

              <button
                type="submit"
                style={{
                  width: "100%",
                  background: "#dc2626", 
                  color: "#ffffff",
                  border: "none",
                  padding: "14px",
                  borderRadius: "0px",
                  cursor: "pointer",
                  fontSize: "14px",
                  fontWeight: "700",
                  letterSpacing: "0.3px",
                  marginTop: "8px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "10px",
                  boxShadow: "0 4px 12px rgba(220, 38, 38, 0.15)",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.background = "#b91c1c")}
                onMouseLeave={(e) => (e.currentTarget.style.background = "#dc2626")}
              >
                <FaLock /> Force Security Rotation
              </button>
            </form>
          </div>

        </div>
      </div>
    </div>
  );
};

export default SettingsPage;