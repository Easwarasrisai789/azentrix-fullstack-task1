import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

import Sidebar from "../layout/Sidebar";
import Topbar from "../layout/Topbar";

import { 
  FaMagnifyingGlass,
  FaBookOpen,
  FaQuestion,
  FaWallet,
  FaChartPie,
  FaArrowRight,
  FaShieldHalved
} from "react-icons/fa6";

const HelpCenterPage = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [isInputFocused, setIsInputFocused] = useState(false);
  
  // Real-time Viewport Tracking for Responsive Layout Adjustments
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Complete User Instruction Guide Database Matrix
  const guideSections = [
    {
      id: "getting-started",
      title: "1. Core System Infrastructure Overview",
      icon: <FaBookOpen />,
      items: [
        {
          q: "What is FinVista?",
          a: "FinVista is an enterprise-grade financial ledger and analytics hub designed to track cash flows, automate future pipeline events, and provide diagnostic breakdowns of asset pools."
        },
        {
          q: "How does the platform calculate my 'Savings' metric?",
          a: "Savings are generated via a strict systemic distribution coefficient. The calculation engine isolates your net liquidity balance (Total Income - Total Expenses) and locks exactly 40% of it into your reserves. If your expenditures exceed total inflows, the tracker defaults safely to ₹0 instead of dropping into negative values."
        }
      ]
    },
    {
      id: "transactions-ledger",
      title: "2. Executing & Modifying Transactions",
      icon: <FaWallet />,
      items: [
        {
          q: "What are the three different classification operator types?",
          a: "1. Add Money (+ Income): Injects direct liquidity assets into your ledger ecosystem.\n2. Remove Money (- Expense): Subtracts expenditure outlays directly from liquid cash.\n3. Schedule Future Tracking Event: Places an incoming or outgoing pipeline target execution on a specific timeline calendar date. This remains 'Pending' and does not alter your current balance until its date parameters are fulfilled."
        },
        {
          q: "How do I update or delete a transaction?",
          a: "Navigate to either the Transactions page or the standalone History page. Click the grey pencil icon to pull data back up into the operational workspace form to modify, or click the trash can icon to permanently purge the document directly from the Firestore collection."
        }
      ]
    },
    {
      id: "analytics-reporting",
      title: "3. Diagnostic Analytics & Statement Exports",
      icon: <FaChartPie />,
      items: [
        {
          q: "What does the 'Burndown Velocity' percentage mean?",
          a: "Burndown Velocity represents the rate at which incoming asset value is consumed by expenses. It is calculated by dividing total expenses by total income. A lower percentage indicates optimal wealth preservation."
        },
        {
          q: "How do I filter data and download my statement as a PDF?",
          a: "Go to the History page in your sidebar. Use the administrative filter instruments bar at the top to slice records by specific Months and Years. Click 'Export Filtered Statement PDF' to compile and download a beautifully formatted report directly through your browser sandbox."
        }
      ]
    },
    {
      id: "security-rules",
      title: "4. Account Security Protocols",
      icon: <FaShieldHalved />,
      items: [
        {
          q: "How do I modify my mobile number or rotate my password credentials?",
          a: "Head to the 'Settings' tab via the left sidebar. The left console panel handles account parameters (Name, Email, Phone), while the right panel handles forced security credential rotations. Be sure to confirm your new alphanumeric selection to rewrite the keys safely."
        }
      ]
    }
  ];

  // Filter guides directly matching text parameters search strings
  const filteredSections = guideSections.map(section => {
    const items = section.items.filter(item => 
      item.q.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.a.toLowerCase().includes(searchQuery.toLowerCase())
    );
    return { ...section, items };
  }).filter(section => section.items.length > 0);

  // --- DYNAMIC RESPONSIVE BREAKPOINT CONDITIONALS ---
  const isMobileLayout = windowWidth <= 960;

  // Plain Sharp Structural Style Variables
  const containerBoxStyle = {
    background: "#ffffff",
    border: "1px solid #cbd5e1",
    borderRadius: "0px", 
    padding: isMobileLayout ? "20px" : "32px",
    boxShadow: "0 10px 25px -5px rgba(15, 23, 42, 0.03)",
    marginBottom: "24px",
    boxSizing: "border-box"
  };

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
      <Sidebar />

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

        {/* HEAD LOG HEADER SUMMARY BOX */}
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
              Operator Knowledge Base
            </h1>
            <p style={{ color: "#475569", margin: "4px 0 0 0", fontSize: isMobileLayout ? "14px" : "15px", lineHeight: "1.5" }}>
              Your central instruction manual for calculations, transaction execution protocols, and platform telemetry.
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
            &larr; Return to Dashboard
          </button>
        </div>

        {/* INTERACTIVE SEARCH UTILITY BLOCK */}
        <div style={{ ...containerBoxStyle, padding: "24px" }}>
          <div 
            style={{ 
              display: "flex", 
              alignItems: "center", 
              background: "#ffffff", 
              border: isInputFocused ? "2px solid #2563eb" : "1px solid #cbd5e1", 
              padding: "12px 14px", 
              gap: "12px", 
              transition: "all 0.15s ease" 
            }}
          >
            <FaMagnifyingGlass style={{ color: isInputFocused ? "#2563eb" : "#64748b", fontSize: "16px", flexShrink: 0 }} />
            <input 
              type="text" 
              placeholder={isMobileLayout ? "Search guide modules..." : "Search user guides, mathematics equations, operational workflows..."}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => setIsInputFocused(true)}
              onBlur={() => setIsInputFocused(false)}
              style={{ width: "100%", border: "none", outline: "none", fontSize: "14px", color: "#0f172a", background: "transparent" }}
            />
          </div>
        </div>

        {/* INSTRUCTION MANUAL LIST ACCORDION BLUEPRINT */}
        {filteredSections.length === 0 ? (
          <div style={{ ...containerBoxStyle, textAlign: "center", padding: "48px 20px" }}>
            <FaQuestion style={{ fontSize: "36px", color: "#94a3b8", marginBottom: "16px" }} />
            <p style={{ color: "#64748b", margin: 0, fontSize: "15px" }}>No matched operations manuals or index queries matching "{searchQuery}" could be resolved.</p>
          </div>
        ) : (
          filteredSections.map((section) => (
            <div key={section.id} style={containerBoxStyle}>
              {/* Section Header */}
              <div 
                style={{ 
                  display: "flex", 
                  alignItems: "center", 
                  gap: "12px", 
                  borderBottom: "1px solid #cbd5e1", 
                  paddingBottom: "16px", 
                  marginBottom: "20px", 
                  color: "#2563eb" 
                }}
              >
                <span style={{ fontSize: "18px", display: "flex", alignItems: "center" }}>{section.icon}</span>
                <h3 style={{ margin: 0, fontSize: isMobileLayout ? "16px" : "18px", fontWeight: "800", color: "#0f172a" }}>{section.title}</h3>
              </div>

              {/* Section Items */}
              <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
                {section.items.map((item, idx) => (
                  <div 
                    key={idx} 
                    style={{ 
                      background: "#f8fafc", 
                      borderLeft: "4px solid #0f172a", 
                      padding: isMobileLayout ? "16px" : "20px" 
                    }}
                  >
                    <h4 
                      style={{ 
                        margin: "0 0 10px 0", 
                        fontSize: "14px", 
                        fontWeight: "700", 
                        color: "#0f172a", 
                        display: "flex", 
                        alignItems: "flex-start", 
                        gap: "8px",
                        lineHeight: "1.4"
                      }}
                    >
                      <FaArrowRight style={{ fontSize: "11px", color: "#2563eb", marginTop: "4px", flexShrink: 0 }} /> 
                      <span>{item.q}</span>
                    </h4>
                    <p style={{ margin: 0, fontSize: "14px", color: "#475569", lineHeight: "1.6", whiteSpace: "pre-line", wordBreak: "break-word" }}>
                      {item.a}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))
        )}

      </div>
    </div>
  );
};

export default HelpCenterPage;