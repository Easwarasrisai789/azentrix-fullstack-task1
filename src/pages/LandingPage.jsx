import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

// Classic FontAwesome Icons Path
import {
  FaWallet,
  FaChartPie,
  FaMobileAlt,
  FaShieldAlt,
} from "react-icons/fa";

// FontAwesome 6 Layout Icons Path
import { 
  FaBars, 
  FaXmark, 
  FaArrowRight 
} from "react-icons/fa6";

const LandingPage = () => {
  // Real-time Viewport Tracking to Adapt Layout Parameters dynamically
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
      if (window.innerWidth > 960) setIsMobileMenuOpen(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // --- DYNAMIC RESPONSIVE BREAKPOINT CONDITIONALS ---
  const isMobileLayout = windowWidth <= 960;

  // Enhanced Contrast Sharp Light Theme Cards
  const serviceCard = {
    background: "#ffffff", 
    border: "1px solid #cbd5e1", 
    borderRadius: "0px", 
    padding: isMobileLayout ? "30px 20px" : "40px 30px",
    textAlign: "left",
    boxShadow: "0 10px 25px -5px rgba(15, 23, 42, 0.05)", 
    display: "flex",
    flexDirection: "column",
    boxSizing: "border-box"
  };

  // Structured Alignment Icon Wrapper Style
  const iconWrapperStyle = {
    background: "rgba(37, 99, 235, 0.08)",
    width: "50px",
    height: "50px",
    borderRadius: "0px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: "24px",
  };

  // Grid Typography Balancing Style
  const cardHeaderStyle = {
    fontSize: "18px",
    fontWeight: "700",
    minHeight: isMobileLayout ? "auto" : "54px", 
    marginTop: 0,
    marginBottom: "12px",
    color: "#0f172a",
    lineHeight: "1.3",
  };

  return (
    <div
      style={{
        background: "#f8fafc", 
        minHeight: "100vh",
        color: "#0f172a",
        fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
        overflowX: "hidden",
        paddingTop: isMobileLayout ? "64px" : "74px", 
        boxSizing: "border-box"
      }}
    >
      {/* Fixed White Header Navbar Row Strip */}
      <nav
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: isMobileLayout ? "14px 6%" : "20px 8%",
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

        {/* Desktop Anchor Link Menu */}
        {!isMobileLayout && (
          <div style={{ display: "flex", gap: "32px", alignItems: "center" }}>
            <a href="#about" style={{ textDecoration: "none", color: "#334155", fontWeight: "600", fontSize: "15px" }}>About</a>
            <a href="#services" style={{ textDecoration: "none", color: "#334155", fontWeight: "600", fontSize: "15px" }}>Capabilities</a>
            <a href="#specifications" style={{ textDecoration: "none", color: "#334155", fontWeight: "600", fontSize: "15px" }}>Technical Specs</a>
            <Link to="/login" style={{ textDecoration: "none" }}>
              <button
                style={{
                  background: "#0f172a",
                  color: "#ffffff",
                  border: "none",
                  padding: "10px 22px",
                  borderRadius: "0px",
                  cursor: "pointer",
                  fontSize: "14px",
                  fontWeight: "600",
                  letterSpacing: "0.2px",
                }}
              >
                Sign In
              </button>
            </Link>
          </div>
        )}

        {/* Mobile Toggle Trigger Button */}
        {isMobileLayout && (
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            style={{ background: "transparent", border: "none", color: "#0f172a", fontSize: "20px", cursor: "pointer", display: "flex", alignItems: "center" }}
          >
            {isMobileMenuOpen ? <FaXmark /> : <FaBars />}
          </button>
        )}
      </nav>

      {/* Mobile Slide-down Overlay Navigation Drawer */}
      {isMobileLayout && isMobileMenuOpen && (
        <div
          style={{
            position: "fixed",
            top: "64px",
            left: 0,
            width: "100%",
            background: "#ffffff",
            borderBottom: "2px solid #0f172a",
            zIndex: 999,
            padding: "20px",
            boxSizing: "border-box",
            display: "flex",
            flexDirection: "column",
            gap: "16px",
            boxShadow: "0 10px 25px rgba(15,23,42,0.08)"
          }}
        >
          {/* ✅ FIXED: Duplicate href attribute successfully purged */}
          <a href="#about" onClick={() => setIsMobileMenuOpen(false)} style={{ textDecoration: "none", color: "#334155", fontWeight: "600", fontSize: "15px" }}>About</a>
          <a href="#services" onClick={() => setIsMobileMenuOpen(false)} style={{ textDecoration: "none", color: "#334155", fontWeight: "600", fontSize: "15px" }}>Capabilities</a>
          <a href="#specifications" onClick={() => setIsMobileMenuOpen(false)} style={{ textDecoration: "none", color: "#334155", fontWeight: "600", fontSize: "15px" }}>Technical Specs</a>
          <Link to="/login" onClick={() => setIsMobileMenuOpen(false)} style={{ textDecoration: "none", width: "100%" }}>
            <button style={{ background: "#0f172a", color: "#ffffff", border: "none", padding: "12px", width: "100%", fontWeight: "600" }}>Sign In</button>
          </Link>
        </div>
      )}

      {/* Hero Intro Section Block Container */}
      <section
        style={{
          padding: isMobileLayout ? "60px 6%" : "100px 8%",
          display: "grid",
          gridTemplateColumns: isMobileLayout ? "1fr" : "1.1fr 0.9fr",
          gap: isMobileLayout ? "48px" : "80px",
          alignItems: "center",
          maxWidth: "1400px",
          margin: "0 auto",
          boxSizing: "border-box"
        }}
      >
        <div style={{ textAlign: isMobileLayout ? "center" : "left" }}>
          <span
            style={{
              background: "rgba(37, 99, 235, 0.08)",
              color: "#2563eb",
              padding: "6px 16px",
              borderRadius: "0px",
              fontSize: "13px",
              fontWeight: "700",
              letterSpacing: "0.5px",
              border: "1px solid rgba(37, 99, 235, 0.2)",
              display: "inline-block",
              marginBottom: "20px",
            }}
          >
            Introducing FinVista 2.0
          </span>

          <h1
            style={{
              fontSize: isMobileLayout ? "34px" : "56px",
              lineHeight: "1.15",
              marginBottom: "24px",
              fontWeight: "800",
              letterSpacing: "-1.5px",
              color: "#0f172a",
            }}
          >
            Smart budget tracking for structured capital growth.
          </h1>

          <p
            style={{
              fontSize: isMobileLayout ? "16px" : "18px",
              lineHeight: "1.7",
              color: "#475569",
              marginBottom: "36px",
            }}
          >
            FinVista implements automated diagnostics and enterprise-grade ledger telemetry. Map asset distribution ratios, manage expenditure velocity, and export verified statements instantly.
          </p>

          <div style={{ display: "flex", flexDirection: isMobileLayout ? "column" : "row", gap: "16px", justifyContent: isMobileLayout ? "center" : "flex-start" }}>
            <Link to="/register" style={{ width: isMobileLayout ? "100%" : "auto" }}>
              <button
                style={{
                  background: "#2563eb",
                  color: "#ffffff",
                  border: "none",
                  padding: "16px 32px",
                  borderRadius: "0px",
                  cursor: "pointer",
                  fontWeight: "600",
                  fontSize: "15px",
                  width: "100%",
                  boxShadow: "0 4px 20px rgba(37, 99, 235, 0.25)",
                }}
              >
                Get Started Free
              </button>
            </Link>

            <Link to="/login" style={{ width: isMobileLayout ? "100%" : "auto" }}>
              <button
                style={{
                  background: "#ffffff",
                  border: "1px solid #cbd5e1",
                  color: "#0f172a",
                  padding: "16px 32px",
                  borderRadius: "0px",
                  cursor: "pointer",
                  fontWeight: "600",
                  fontSize: "15px",
                  width: "100%",
                  boxShadow: "0 2px 10px rgba(15, 23, 42, 0.04)",
                }}
              >
                Request Demo
              </button>
            </Link>
          </div>
        </div>

        {/* Real-time Telemetry Dashboard Sandbox Preview Graphic */}
        <div
          style={{
            background: "#ffffff",
            border: "1px solid #cbd5e1",
            borderRadius: "0px",
            padding: isMobileLayout ? "24px 16px" : "32px",
            boxShadow: "0 30px 60px -15px rgba(15, 23, 42, 0.1)",
            boxSizing: "border-box",
            width: "100%"
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "24px" }}>
            <h3 style={{ fontSize: "15px", fontWeight: "700", color: "#475569", margin: 0 }}>System Matrix Engine Preview</h3>
            <span style={{ fontSize: "11px", color: "#16a34a", background: "#f0fdf4", border: "1px solid #bbf7d0", padding: "4px 10px", borderRadius: "0px", fontWeight: "600" }}>Live Synchronization</span>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <div style={{ background: "#f8fafc", border: "1px solid #e2e8f0", padding: "16px 20px", borderRadius: "0px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ color: "#475569", fontSize: "14px", fontWeight: "500" }}>Gross Earnings</span>
              <strong style={{ color: "#16a34a", fontSize: "18px", fontWeight: "700" }}>₹ 80,000</strong>
            </div>

            <div style={{ background: "#f8fafc", border: "1px solid #e2e8f0", padding: "16px 20px", borderRadius: "0px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ color: "#475569", fontSize: "14px", fontWeight: "500" }}>Outflows & Expenses</span>
              <strong style={{ color: "#dc2626", fontSize: "18px", fontWeight: "700" }}>₹ 30,000</strong>
            </div>

            <hr style={{ border: "none", height: "1px", background: "#e2e8f0", margin: "8px 0" }} />

            <div style={{ background: "rgba(37, 99, 235, 0.04)", border: "1px solid rgba(37, 99, 235, 0.2)", padding: "20px", borderRadius: "0px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ color: "#1e40af", fontSize: "14px", fontWeight: "600" }}>Net Liquidity Balance</span>
              <strong style={{ color: "#2563eb", fontSize: "22px", fontWeight: "800" }}>₹ 50,000</strong>
            </div>
          </div>
        </div>
      </section>

      {/* About Section - Structured White Block Configuration */}
      <section
        id="about"
        style={{
          padding: isMobileLayout ? "60px 6%" : "100px 8%",
          textAlign: "center",
          borderTop: "1px solid #e2e8f0",
          borderBottom: "1px solid #e2e8f0",
          background: "#ffffff",
          boxSizing: "border-box"
        }}
      >
        <h2
          style={{
            fontSize: isMobileLayout ? "28px" : "36px",
            fontWeight: "800",
            color: "#0f172a",
            marginBottom: "20px",
            letterSpacing: "-0.5px",
          }}
        >
          Secure Architecture & Mathematical Integrity
        </h2>

        <p
          style={{
            maxWidth: "800px",
            margin: "0 auto 32px auto",
            color: "#475569",
            lineHeight: "1.8",
            fontSize: isMobileLayout ? "15px" : "16px",
          }}
        >
          FinVista combines rigid cloud data storage wrappers with high-performance real-time analytics dashboards. Built around a standard **40% Enforced Savings coefficient**, the engine automatically allocates net reserves into isolated pools, ensuring math-driven financial stability for all operator logs.
        </p>

        <div style={{ display: "grid", gridTemplateColumns: isMobileLayout ? "1fr" : "1fr 1fr", gap: "24px", maxWidth: "900px", margin: "0 auto", textAlign: "left" }}>
          <div style={{ background: "#f8fafc", padding: "24px", borderLeft: "4px solid #2563eb" }}>
            <h4 style={{ margin: "0 0 8px 0", fontWeight: "700", color: "#0f172a" }}>
              <FaArrowRight style={{ fontSize: "11px", color: "#2563eb", marginRight: "6px" }} /> 
              Enforced Savings Pool Rules
            </h4>
            <p style={{ margin: 0, fontSize: "14px", color: "#475569", lineHeight: "1.5" }}>Isolates exactly 40% of positive net balance pools into hidden long-term reserves, setting defaults to ₹0 automatically if outlays cross gross margins.</p>
          </div>
          <div style={{ background: "#f8fafc", padding: "24px", borderLeft: "4px solid #0f172a" }}>
            <h4 style={{ margin: "0 0 8px 0", fontWeight: "700", color: "#0f172a" }}>
              <FaArrowRight style={{ fontSize: "11px", color: "#0f172a", marginRight: "6px" }} /> 
              Immutable Audit Trails
            </h4>
            <p style={{ margin: 0, fontSize: "14px", color: "#475569", lineHeight: "1.5" }}>Every transaction creation, modification, or wipe log communicates directly with secure cloud points, updating across dashboard views in under 200ms.</p>
          </div>
        </div>
      </section>

      {/* Platform Capabilities Capabilities Service Grid */}
      <section
        id="services"
        style={{
          padding: isMobileLayout ? "60px 6%" : "100px 8%",
          maxWidth: "1400px",
          margin: "0 auto",
          boxSizing: "border-box"
        }}
      >
        <div style={{ textAlign: "center", marginBottom: "40px" }}>
          <h2
            style={{
              fontSize: isMobileLayout ? "28px" : "36px",
              fontWeight: "800",
              letterSpacing: "-0.5px",
              marginBottom: "12px",
              color: "#0f172a",
            }}
          >
            Platform Capabilities
          </h2>
          <p style={{ color: "#475569", fontSize: "16px", margin: 0 }}>Integrated systems designed for precise capital orchestration.</p>
        </div>

        {/* Dynamic Grid Layout Container */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: isMobileLayout ? "1fr" : windowWidth <= 1150 ? "1fr 1fr" : "repeat(4, 1fr)",
            gap: "24px",
            marginTop: "40px",
          }}
        >
          {/* Card 1 */}
          <div style={serviceCard}>
            <div style={iconWrapperStyle}>
              <FaWallet size={20} color="#2563eb" />
            </div>
            <h3 style={cardHeaderStyle}>Dual-Action Register</h3>
            <p style={{ color: "#475569", fontSize: "14px", lineHeight: "1.6", margin: 0 }}>
              Instantly track liquid inflows and expense outflows with precise execution logs mapping vectors down to the minute.
            </p>
          </div>

          {/* Card 2 */}
          <div style={serviceCard}>
            <div style={iconWrapperStyle}>
              <FaChartPie size={20} color="#2563eb" />
            </div>
            <h3 style={cardHeaderStyle}>Diagnostics & Analytics</h3>
            <p style={{ color: "#475569", fontSize: "14px", lineHeight: "1.6", margin: 0 }}>
              Monitor system Burndown Velocity, evaluate itemized chart categories, and track progress toward your financial targets.
            </p>
          </div>

          {/* Card 3 */}
          <div style={serviceCard}>
            <div style={iconWrapperStyle}>
              <FaMobileAlt size={20} color="#2563eb" />
            </div>
            <h3 style={cardHeaderStyle}>Fluid Viewport Sync</h3>
            <p style={{ color: "#475569", fontSize: "14px", lineHeight: "1.6", margin: 0 }}>
              Overhauled brutalist architecture templates break down fluidly across mobile views, web desks, and tablets.
            </p>
          </div>

          {/* Card 4 */}
          <div style={serviceCard}>
            <div style={iconWrapperStyle}>
              <FaShieldAlt size={20} color="#2563eb" />
            </div>
            <h3 style={cardHeaderStyle}>Secure Cloud Storage</h3>
            <p style={{ color: "#475569", fontSize: "14px", lineHeight: "1.6", margin: 0 }}>
              Powered by cloud database technology to safely maintain balance logs, profile updates, and encrypted credentials.
            </p>
          </div>
        </div>
      </section>

      {/* Technical Configuration Specifications Vector Info Block */}
      <section 
        id="specifications"
        style={{
          padding: isMobileLayout ? "60px 6%" : "80px 8%",
          background: "#0f172a",
          color: "#ffffff",
          boxSizing: "border-box"
        }}
      >
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <h3 style={{ fontSize: "24px", fontWeight: "800", margin: "0 0 16px 0", color: "#ffffff" }}>Core Engineering Specifications</h3>
          <p style={{ color: "#94a3b8", fontSize: "15px", margin: "0 0 32px 0", lineHeight: "1.6" }}>
            A mathematical overview of the environment parameters configured across your unified FinVista architecture:
          </p>
          
          <div style={{ display: "grid", gridTemplateColumns: isMobileLayout ? "1fr" : "repeat(3, 1fr)", gap: "24px" }}>
            <div style={{ borderTop: "2px solid #2563eb", paddingTop: "16px" }}>
              <strong style={{ display: "block", fontSize: "13px", color: "#38bdf8", letterSpacing: "1px" }}>RESERVE PARAMETER</strong>
              <h2 style={{ margin: "8px 0", fontSize: "32px", fontWeight: "800" }}>40% Fixed</h2>
              <span style={{ color: "#94a3b8", fontSize: "13px" }}>Systemic savings isolation multiplier.</span>
            </div>
            <div style={{ borderTop: "2px solid #16a34a", paddingTop: "16px" }}>
              <strong style={{ display: "block", fontSize: "13px", color: "#4ade80", letterSpacing: "1px" }}>LATENCY BOUNDARY</strong>
              <h2 style={{ margin: "8px 0", fontSize: "32px", fontWeight: "800" }}>&lt; 200ms</h2>
              <span style={{ color: "#94a3b8", fontSize: "13px" }}> Firestore stream write reconciliation time.</span>
            </div>
            <div style={{ borderTop: "2px solid #dc2626", paddingTop: "16px" }}>
              <strong style={{ display: "block", fontSize: "13px", color: "#f87171", letterSpacing: "1px" }}>COMPILE STRUCTURE</strong>
              <h2 style={{ margin: "8px 0", fontSize: "32px", fontWeight: "800" }}>jsPDF Engine</h2>
              <span style={{ color: "#94a3b8", fontSize: "13px" }}>Instant browser sandbox table PDF reporting.</span>
            </div>
          </div>
        </div>
      </section>

      {/* Official Black Background Footer Block */}
      <footer
        style={{
          padding: isMobileLayout ? "40px 6%" : "60px 8% 40px 8%",
          background: "#000000",
          borderTop: "1px solid #1e293b",
          display: "flex",
          flexDirection: isMobileLayout ? "column" : "row",
          gap: isMobileLayout ? "24px" : "0px",
          justifyContent: "space-between",
          alignItems: isMobileLayout ? "flex-start" : "center",
          boxSizing: "border-box"
        }}
      >
        <div>
          <h3 style={{ fontSize: "18px", fontWeight: "800", margin: 0, color: "#ffffff" }}>FinVista</h3>
          <p style={{ color: "#94a3b8", fontSize: "13px", margin: "6px 0 0 0", lineHeight: "1.5" }}>
            The official architectural standard for modern asset intelligence.
          </p>
        </div>

        <p style={{ color: "#64748b", fontSize: "13px", margin: 0, textAlign: isMobileLayout ? "left" : "right" }}>
          &copy; 2026 FinVista Inc. All rights reserved.
        </p>
      </footer>
    </div>
  );
};

export default LandingPage;