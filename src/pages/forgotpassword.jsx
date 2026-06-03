import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const ForgotPassword = () => {
  const navigate = useNavigate();
  const { resetPassword } = useAuth();
  const [email, setEmail] = useState("");
  const [isInputFocused, setIsInputFocused] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleResetPassword = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      await resetPassword(email.trim());
      setIsSubmitted(true);
    } catch (error) {
      const message =
        error.code === "auth/user-not-found"
          ? "No account found with this email address."
          : error.code === "auth/invalid-email"
            ? "Please enter a valid email address."
            : error.message;
      alert(message);
    } finally {
      setIsLoading(false);
    }
  };

  // Standardized architectural input framework
  const inputStyle = {
    width: "100%",
    padding: "14px 16px",
    background: "#ffffff",
    border: isInputFocused ? "2px solid #2563eb" : "1px solid #cbd5e1",
    borderRadius: "0px", // Strict plain sharp corners
    fontSize: "15px",
    color: "#0f172a",
    fontFamily: "'Inter', sans-serif",
    boxSizing: "border-box",
    marginBottom: "24px",
    outline: "none",
    transition: "all 0.15s ease",
  };

  return (
    <div
      style={{
        background: "#f8fafc", // Clean, premium light slate foundation
        minHeight: "100vh",
        color: "#0f172a",
        fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
        overflowX: "hidden",
        paddingTop: "74px", // Matches navbar block elevation
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Maximum Visibility Fixed White Navbar */}
      <nav
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "20px 8%",
          background: "#ffffff",
          borderBottom: "2px solid #0f172a",
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 1000,
          boxShadow: "0 4px 20px rgba(15, 23, 42, 0.04)",
        }}
      >
        <h2
          style={{
            color: "#0f172a",
            margin: 0,
            fontSize: "24px",
            fontWeight: "800",
            letterSpacing: "-0.5px",
          }}
        >
          <span style={{ color: "#2563eb" }}>Fin</span>Vista
        </h2>

        <Link to="/login" style={{ textDecoration: "none" }}>
          <button
            style={{
              background: "transparent",
              color: "#334155",
              border: "1px solid #cbd5e1",
              padding: "10px 20px",
              borderRadius: "0px",
              cursor: "pointer",
              fontSize: "14px",
              fontWeight: "600",
              letterSpacing: "0.2px",
            }}
          >
            Back To Login
          </button>
        </Link>
      </nav>

      {/* Central Identity Recovery Workspace */}
      <div
        style={{
          flex: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "60px 20px",
        }}
      >
        <div
          style={{
            width: "100%",
            maxWidth: "450px",
            background: "#ffffff",
            border: "1px solid #cbd5e1",
            borderRadius: "0px",
            padding: "48px 40px",
            boxShadow: "0 20px 40px -15px rgba(15, 23, 42, 0.06)",
          }}
        >
          <h2
            style={{
              fontSize: "28px",
              fontWeight: "800",
              color: "#0f172a",
              marginTop: 0,
              marginBottom: "8px",
              letterSpacing: "-0.5px",
            }}
          >
            Recover Password
          </h2>

          <p
            style={{
              color: "#64748b",
              fontSize: "14px",
              margin: "0 0 32px 0",
              fontWeight: "500",
              lineHeight: "1.5",
            }}
          >
            {!isSubmitted
              ? "Provide your registered system account email below, and we will transmit credentials recovery routing documentation."
              : "Recovery verification tracking sent. Please process validation steps through your inbox to re-establish authorization."}
          </p>

          {!isSubmitted ? (
            <form onSubmit={handleResetPassword}>
              <label
                style={{
                  display: "block",
                  fontSize: "13px",
                  fontWeight: "700",
                  marginBottom: "6px",
                  color: "#334155",
                  letterSpacing: "0.2px",
                }}
              >
                ACCOUNT EMAIL ADDRESS
              </label>
              <input
                type="email"
                placeholder="name@company.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onFocus={() => setIsInputFocused(true)}
                onBlur={() => setIsInputFocused(false)}
                required
                style={inputStyle}
              />

              <button
                type="submit"
                disabled={isLoading}
                style={{
                  width: "100%",
                  background: isLoading ? "#94a3b8" : "#0f172a",
                  color: "#ffffff",
                  border: "none",
                  padding: "14px",
                  borderRadius: "0px",
                  cursor: isLoading ? "not-allowed" : "pointer",
                  fontSize: "15px",
                  fontWeight: "600",
                  letterSpacing: "0.3px",
                  boxShadow: "0 4px 12px rgba(15, 23, 42, 0.15)",
                  transition: "background-color 0.2s ease",
                }}
                onMouseEnter={(e) => {
                  if (!isLoading) e.target.style.background = "#2563eb";
                }}
                onMouseLeave={(e) => {
                  if (!isLoading) e.target.style.background = "#0f172a";
                }}
              >
                {isLoading ? "Sending..." : "Send Reset Link"}
              </button>
            </form>
          ) : (
            <button
              onClick={() => navigate("/login")}
              style={{
                width: "100%",
                background: "#2563eb",
                color: "#ffffff",
                border: "none",
                padding: "14px",
                borderRadius: "0px",
                cursor: "pointer",
                fontSize: "15px",
                fontWeight: "600",
                letterSpacing: "0.3px",
                boxShadow: "0 4px 12px rgba(37, 99, 235, 0.2)",
              }}
            >
              Return To Access Desk
            </button>
          )}

          <div style={{ textAlign: "center", marginTop: "32px" }}>
            <Link
              to="/login"
              style={{
                color: "#2563eb",
                textDecoration: "none",
                fontWeight: "700",
                fontSize: "14px",
              }}
            >
              Back to Login
            </Link>
          </div>
        </div>
      </div>

      {/* Official Black Background Footer Block */}
      <footer
        style={{
          padding: "30px 8%",
          background: "#000000",
          borderTop: "1px solid #1e293b",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginTop: "auto",
        }}
      >
        <div>
          <h3 style={{ fontSize: "16px", fontWeight: "800", margin: 0, color: "#ffffff", letterSpacing: "-0.5px" }}>
            FinVista
          </h3>
        </div>
        <p style={{ color: "#64748b", fontSize: "12px", margin: 0 }}>
          &copy; 2026 FinVista Inc. All rights reserved.
        </p>
      </footer>
    </div>
  );
};

export default ForgotPassword;