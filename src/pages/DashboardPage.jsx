import { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";

import Sidebar from "../layout/Sidebar";
import Topbar from "../layout/Topbar";
import { getTransactions } from "../services/firestoreService";
import { useAuth } from "../context/AuthContext";
import { Pie } from "react-chartjs-2";

import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";

import {
  FaArrowTrendUp,
  FaArrowTrendDown,
  FaWallet,
  FaPiggyBank,
  FaMoneyBillTrendUp,
  FaBullseye,
} from "react-icons/fa6";

ChartJS.register(ArcElement, Tooltip, Legend);

const DashboardPage = () => {
  const navigate = useNavigate();
  const { currentUser } = useAuth() || {};
  const [transactions, setTransactions] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  
  // Real-time Viewport Tracking for Fluid Matrix Adjustments
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);

  // FIX: Using useCallback to resolve ESLint missing dependency warning
  // Now correctly uses currentUser.uid to fetch SPECIFIC user data
  const fetchTransactions = useCallback(async () => {
    if (!currentUser?.uid) {
      setIsLoading(false);
      return;
    }
    
    try {
      setIsLoading(true);
      const data = await getTransactions(currentUser.uid);
      setTransactions(data || []);
    } catch (error) {
      console.error("Ledger query failure matrix:", error);
      setTransactions([]);
    } finally {
      setIsLoading(false);
    }
  }, [currentUser?.uid]);

  // Syncs whenever profile switches
  useEffect(() => {
    if (currentUser?.uid) {
      fetchTransactions();
    } else {
      setTransactions([]); 
      setIsLoading(false);
    }
    
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    window.addEventListener("focus", fetchTransactions);
    
    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("focus", fetchTransactions);
    };
  }, [fetchTransactions, currentUser?.uid]);

  // Compute Core Financial Metrics
  const income = transactions
    .filter((item) => item.type === "income")
    .reduce((acc, item) => acc + (Number(item.amount) || 0), 0);

  const expense = transactions
    .filter((item) => item.type === "expense")
    .reduce((acc, item) => acc + (Number(item.amount) || 0), 0);

  const balance = income - expense;
  const savings = Math.max(Math.floor(balance * 0.4), 0);
  const goalAmount = 50000;
  const goalPercentage = Math.min((savings / goalAmount) * 100, 100);

  const chartData = {
    labels: ["Income", "Expenses", "Savings"],
    datasets: [
      {
        data: [income, expense, savings],
        backgroundColor: ["#16a34a", "#dc2626", "#2563eb"],
        borderWidth: 1,
        borderColor: "#ffffff",
      },
    ],
  };

  const isMobile = windowWidth <= 768;
  const isTablet = windowWidth > 768 && windowWidth <= 1150;

  const subCardStyle = {
    background: "#ffffff",
    border: "1px solid #e2e8f0",
    borderRadius: "0px", 
    padding: isMobile ? "16px" : "24px",
    boxShadow: "0 4px 12px rgba(15, 23, 42, 0.02)",
  };

  return (
    <div 
      className="dashboard-layout" 
      style={{ 
        display: "flex", 
        minHeight: "100vh", 
        background: "#f8fafc",
        flexDirection: isMobile ? "column" : "row"
      }}
    >
      <Sidebar />

      <div
        className="dashboard-content"
        style={{
          flex: 1,
          padding: isMobile ? "20px 4%" : "32px 6%",
          background: "#f8fafc",
          color: "#0f172a",
          fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
          boxSizing: "border-box",
          overflowX: "hidden"
        }}
      >
        <Topbar />

        {/* HERO WELCOME BANNER SECTION */}
        <div
          style={{
            marginTop: "32px",
            padding: isMobile ? "24px" : "32px 40px",
            borderRadius: "0px",
            background: "#ffffff",
            border: "1px solid #cbd5e1",
            borderLeft: "4px solid #2563eb", 
            display: "flex",
            flexDirection: isMobile ? "column" : "row",
            gap: isMobile ? "20px" : "0px",
            justifyContent: "space-between",
            alignItems: isMobile ? "flex-start" : "center",
            boxShadow: "0 10px 25px -5px rgba(15, 23, 42, 0.04)",
          }}
        >
          <div>
            <p style={{ color: "#2563eb", letterSpacing: "1.5px", fontSize: "12px", fontWeight: "700", margin: 0 }}>
              SYSTEM OPERATIONS CONTROL
            </p>
            <h1 style={{ fontSize: isMobile ? "26px" : "32px", fontWeight: "800", marginTop: "8px", marginBottom: "8px", color: "#0f172a", letterSpacing: "-0.5px" }}>
              Welcome Back 👋
            </h1>
            <p style={{ color: "#475569", margin: 0, fontSize: isMobile ? "14px" : "15px", lineHeight: "1.5" }}>
              Monitor your asset allocations, expenditure outlays, and target points in real-time.
            </p>
          </div>
          <FaMoneyBillTrendUp style={{ fontSize: isMobile ? "44px" : "56px", color: "#2563eb", alignSelf: isMobile ? "flex-end" : "center" }} />
        </div>

        {/* LIQUIDITY POSITION PANEL */}
        <div
          style={{
            marginTop: "24px",
            background: "#0f172a", 
            padding: isMobile ? "24px" : "32px 40px",
            borderRadius: "0px",
            border: "1px solid #0f172a",
            display: "flex",
            flexDirection: isMobile ? "column" : "row",
            gap: isMobile ? "24px" : "0px",
            justifyContent: "space-between",
            alignItems: isMobile ? "stretch" : "center",
            color: "#ffffff",
            boxShadow: "0 20px 40px -15px rgba(15, 23, 42, 0.2)",
          }}
        >
          <div>
            <p style={{ color: "#94a3b8", fontSize: "13px", fontWeight: "500", margin: 0, letterSpacing: "0.5px" }}>
              NET LIQUIDITY BALANCE
            </p>
            <h1 style={{ fontSize: isMobile ? "32px" : "44px", fontWeight: "800", margin: "8px 0", letterSpacing: "-1px" }}>
              ₹ {balance.toLocaleString()}
            </h1>
            <span style={{ fontSize: "11px", color: isLoading ? "#fbbf24" : "#4ade80", background: isLoading ? "rgba(251, 191, 36, 0.1)" : "rgba(74, 222, 128, 0.1)", padding: "4px 10px", fontWeight: "600" }}>
              {isLoading ? "Fetching Stream..." : "Live Synchronization"}
            </span>
          </div>

          <div style={{ display: "flex", flexDirection: isMobile ? "row" : "column", alignItems: isMobile ? "center" : "flex-end", justifyContent: isMobile ? "space-between" : "flex-start", gap: "14px", flexWrap: "wrap" }}>
            {!isMobile && <FaWallet style={{ fontSize: "40px", color: "#38bdf8" }} />}
            <div style={{ display: "flex", gap: "12px", width: isMobile ? "100%" : "auto" }}>
              <button
                onClick={() => navigate("/transactions")}
                style={{ flex: isMobile ? 1 : "auto", padding: "10px 20px", border: "none", background: "#2563eb", color: "white", borderRadius: "0px", cursor: "pointer", fontWeight: "600", fontSize: "13px" }}
              >
                + Add Entry
              </button>
              <button
                onClick={() => navigate("/analytics")}
                style={{ flex: isMobile ? 1 : "auto", padding: "10px 20px", border: "1px solid rgba(255,255,255,0.2)", background: "transparent", color: "white", borderRadius: "0px", cursor: "pointer", fontWeight: "500", fontSize: "13px" }}
              >
                Analytics
              </button>
            </div>
          </div>
        </div>

        {/* METRICS METADATA SCORECARDS MATRIX */}
        <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : isTablet ? "1fr 1fr" : "repeat(4, 1fr)", gap: "24px", marginTop: "24px" }}>
          <div style={subCardStyle}>
            <div style={{ color: "#16a34a", fontSize: "22px", display: "flex", justifyContent: "space-between", alignItems: "center" }}><FaArrowTrendUp /><span style={{ fontSize: "11px", color: "#64748b", fontWeight: "700" }}>GROSS</span></div>
            <h4 style={{ margin: "14px 0 4px 0", color: "#475569", fontSize: "13px", fontWeight: "600" }}>Total Income</h4>
            <h2 style={{ margin: 0, fontSize: "22px", fontWeight: "700", color: "#0f172a" }}>₹ {income.toLocaleString()}</h2>
          </div>
          <div style={subCardStyle}>
            <div style={{ color: "#dc2626", fontSize: "22px", display: "flex", justifyContent: "space-between", alignItems: "center" }}><FaArrowTrendDown /><span style={{ fontSize: "11px", color: "#64748b", fontWeight: "700" }}>OUTFLOW</span></div>
            <h4 style={{ margin: "14px 0 4px 0", color: "#475569", fontSize: "13px", fontWeight: "600" }}>Expenses</h4>
            <h2 style={{ margin: 0, fontSize: "22px", fontWeight: "700", color: "#0f172a" }}>₹ {expense.toLocaleString()}</h2>
          </div>
          <div style={subCardStyle}>
            <div style={{ color: "#2563eb", fontSize: "22px", display: "flex", justifyContent: "space-between", alignItems: "center" }}><FaWallet /><span style={{ fontSize: "11px", color: "#64748b", fontWeight: "700" }}>DELTA</span></div>
            <h4 style={{ margin: "14px 0 4px 0", color: "#475569", fontSize: "13px", fontWeight: "600" }}>Net Position</h4>
            <h2 style={{ margin: 0, fontSize: "22px", fontWeight: "700", color: "#0f172a" }}>₹ {balance.toLocaleString()}</h2>
          </div>
          <div style={subCardStyle}>
            <div style={{ color: "#7c3aed", fontSize: "22px", display: "flex", justifyContent: "space-between", alignItems: "center" }}><FaPiggyBank /><span style={{ fontSize: "11px", color: "#64748b", fontWeight: "700" }}>RESERVE</span></div>
            <h4 style={{ margin: "14px 0 4px 0", color: "#475569", fontSize: "13px", fontWeight: "600" }}>Calculated Savings</h4>
            <h2 style={{ margin: 0, fontSize: "22px", fontWeight: "700", color: "#0f172a" }}>₹ {savings.toLocaleString()}</h2>
          </div>
        </div>

        {/* ANALYTICS & LOGS */}
        <div style={{ display: "grid", gridTemplateColumns: isMobile || isTablet ? "1fr" : "1.6fr 1.4fr", gap: "24px", marginTop: "24px" }}>
          <div style={subCardStyle}>
            <h3 style={{ margin: "0 0 24px 0", fontSize: "18px", fontWeight: "700" }}>Proportional Vector Analytics</h3>
            <div style={{ width: isMobile ? "100%" : "240px", maxWidth: "240px", margin: "0 auto" }}><Pie data={chartData} /></div>
          </div>
          <div style={subCardStyle}>
            <div style={{ display: "flex", gap: "12px", alignItems: "center", marginBottom: "16px" }}><FaBullseye style={{ fontSize: "24px", color: "#2563eb" }} /><h3 style={{ margin: 0, fontSize: "18px", fontWeight: "700" }}>Target Capital Goal</h3></div>
            <div style={{ height: "8px", background: "#e2e8f0", marginTop: "12px" }}><div style={{ width: `${goalPercentage}%`, height: "100%", background: "#2563eb", transition: "width 0.4s" }} /></div>
            <p style={{ marginTop: "12px", fontSize: "13px", fontWeight: "700", color: "#2563eb" }}>{goalPercentage.toFixed(1)}% Completed</p>
          </div>
        </div>

        {/* RECENT TRANSACTIONS */}
        <div style={{ ...subCardStyle, marginTop: "24px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "20px" }}><h3 style={{ margin: 0, fontSize: "18px", fontWeight: "700" }}>Recent Transactions Ledger</h3><button onClick={() => navigate("/transaction-history")} style={{ background: "none", border: "none", color: "#2563eb", cursor: "pointer", fontWeight: "700" }}>View History &rarr;</button></div>
          {transactions.slice(0, 5).map(item => (
            <div key={item.id} style={{ display: "flex", justifyContent: "space-between", padding: "16px 0", borderBottom: "1px solid #e2e8f0" }}>
              <div><h4 style={{ margin: 0 }}>{item.title}</h4><p style={{ color: "#64748b", fontSize: "11px", margin: 0 }}>{item.type}</p></div>
              <h4 style={{ margin: 0, color: item.type === "income" ? "#16a34a" : "#dc2626" }}>{item.type === "income" ? "+" : "-"} ₹ {item.amount.toLocaleString()}</h4>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;