import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Login = () => {
  const navigate = useNavigate();
  const { loginUser } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isInputFocused, setIsInputFocused] = useState(null);
  
  // Real-time Viewport Tracking for Responsive Matrix Adaptations
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      await loginUser(email, password);
      alert("Login Successful");
      navigate("/dashboard");
    } catch (error) {
      alert(error.message);
    }
  };

  // --- DYNAMIC RESPONSIVE BREAKPOINT CONDITIONALS ---
  const isMobileLayout = windowWidth <= 768;

  // Reusable input styling matrix
  const getInputStyle = (fieldId) => ({
    width: "100%",
    padding: "14px 16px",
    background: "#ffffff",
    border: isInputFocused === fieldId ? "2px solid #2563eb" : "1px solid #cbd5e1",
    borderRadius: "0px", 
    fontSize: "15px",
    color: "#0f172a",
    fontFamily: "'Inter', sans-serif",
    boxSizing: "border-box",
    marginBottom: "20px",
    outline: "none",
    transition: "all 0.15s ease",
  });

  return (
    <div
      style={{
        background: "#f8fafc", 
        minHeight: "100vh",
        color: "#0f172a",
        fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
        overflowX: "hidden",
        paddingTop: isMobileLayout ? "64px" : "74px", 
        display: "flex",
        flexDirection: "column",
        boxSizing: "border-box"
      }}
    >
      {/* Maximum Visibility Fixed White Navbar */}
      <nav
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: isMobileLayout ? "14px 5%" : "20px 8%",
          background: "#ffffff",
          borderBottom: "2px solid #0f172a", 
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 1000,
          boxShadow: "0 4px 20px rgba(15, 23, 42, 0.04)",
          boxSizing: "border-box"
        }}
      >
        <h2
          style={{
            color: "#0f172a",
            margin: 0,
            fontSize: isMobileLayout ? "20px" : "24px",
            fontWeight: "800",
            letterSpacing: "-0.5px",
          }}
        >
          <span style={{ color: "#2563eb" }}>Fin</span>Vista
        </h2>

        <Link to="/" style={{ textDecoration: "none" }}>
          <button
            style={{
              background: "transparent",
              color: "#334155",
              border: "1px solid #cbd5e1",
              padding: isMobileLayout ? "8px 14px" : "10px 20px",
              borderRadius: "0px",
              cursor: "pointer",
              fontSize: isMobileLayout ? "13px" : "14px",
              fontWeight: "600",
              letterSpacing: "0.2px",
            }}
          >
            Back To Home
          </button>
        </Link>
      </nav>

      {/* Central Identity Form Control Desk */}
      <div
        style={{
          flex: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: isMobileLayout ? "40px 16px" : "60px 20px",
          boxSizing: "border-box"
        }}
      >
        <div
          style={{
            width: "100%",
            maxWidth: "450px",
            background: "#ffffff",
            border: "1px solid #cbd5e1",
            borderRadius: "0px",
            padding: isMobileLayout ? "32px 24px" : "48px 40px",
            boxShadow: "0 20px 40px -15px rgba(15, 23, 42, 0.06)",
            boxSizing: "border-box"
          }}
        >
          <h2
            style={{
              fontSize: isMobileLayout ? "24px" : "28px",
              fontWeight: "800",
              color: "#0f172a",
              marginTop: 0,
              marginBottom: "8px",
              letterSpacing: "-0.5px",
            }}
          >
            Login To FinVista
          </h2>
          
          <p
            style={{
              color: "#64748b",
              fontSize: "14px",
              margin: "0 0 32px 0",
              fontWeight: "500",
              lineHeight: "1.5"
            }}
          >
            Enter your credentials to access your financial control desk.
          </p>

          <form onSubmit={handleLogin}>
            <label style={{ display: "block", fontSize: "13px", fontWeight: "700", marginBottom: "6px", color: "#334155", letterSpacing: "0.2px" }}>
              EMAIL ADDRESS
            </label>
            <input
              type="email"
              placeholder="name@company.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onFocus={() => setIsInputFocused("email")}
              onBlur={() => setIsInputFocused(null)}
              required
              style={getInputStyle("email")}
            />

            <label style={{ display: "block", fontSize: "13px", fontWeight: "700", marginBottom: "6px", color: "#334155", letterSpacing: "0.2px" }}>
              PASSWORD
            </label>
            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onFocus={() => setIsInputFocused("password")}
              onBlur={() => setIsInputFocused(null)}
              required
              style={getInputStyle("password")}
            />

            <div
              style={{
                display: "flex",
                justifyContent: "flex-end",
                marginBottom: "28px",
                marginTop: "-8px"
              }}
            >
              <Link
                to="/forgot-password"
                style={{
                  color: "#2563eb",
                  textDecoration: "none",
                  fontSize: "13px",
                  fontWeight: "600",
                }}
              >
                Forgot Password?
              </Link>
            </div>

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
                fontSize: "15px",
                fontWeight: "600",
                letterSpacing: "0.3px",
                boxShadow: "0 4px 12px rgba(15, 23, 42, 0.15)",
                transition: "background-color 0.2s ease",
              }}
              onMouseEnter={(e) => e.target.style.background = "#2563eb"}
              onMouseLeave={(e) => e.target.style.background = "#0f172a"}
            >
              Login
            </button>
          </form>

          <p
            style={{
              textAlign: "center",
              color: "#64748b",
              fontSize: "14px",
              marginTop: "32px",
              marginBottom: 0,
              fontWeight: "500"
            }}
          >
            Don't have an account?{" "}
            <Link
              to="/register"
              style={{
                color: "#2563eb",
                textDecoration: "none",
                fontWeight: "700",
              }}
            >
              Register
            </Link>
          </p>
        </div>
      </div>

      {/* Official Black Background Footer Block */}
      <footer
        style={{
          padding: isMobileLayout ? "24px 5%" : "30px 8%",
          background: "#000000",
          borderTop: "1px solid #1e293b",
          display: "flex",
          flexDirection: isMobileLayout ? "column" : "row",
          gap: isMobileLayout ? "12px" : "0px",
          justifyContent: "space-between",
          alignItems: "center",
          marginTop: "auto",
          boxSizing: "border-box"
        }}
      >
        <div>
          <h3 style={{ fontSize: "16px", fontWeight: "800", margin: 0, color: "#ffffff", letterSpacing: "-0.5px" }}>FinVista</h3>
        </div>
        <p style={{ color: "#64748b", fontSize: "12px", margin: 0, textAlign: isMobileLayout ? "center" : "right" }}>
          &copy; 2026 FinVista Inc. All rights reserved.
        </p>
      </footer>
    </div>
  );
};

export default Login;