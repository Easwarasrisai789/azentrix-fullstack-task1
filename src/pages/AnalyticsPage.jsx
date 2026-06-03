import { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";

import Sidebar from "../layout/Sidebar";
import Topbar from "../layout/Topbar";
import { getTransactions } from "../services/firestoreService";
import { useAuth } from "../context/AuthContext";
import { Bar, Doughnut } from "react-chartjs-2";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from "chart.js";

import {
  FaArrowTrendUp,
  FaArrowTrendDown,
  FaPiggyBank,
  FaCalendarDays,
  FaCircleInfo
} from "react-icons/fa6";

// Register all required ChartJS infrastructure modules
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

const AnalyticsPage = () => {
  const navigate = useNavigate();
  const { currentUser } = useAuth() || {};
  const [transactions, setTransactions] = useState([]);

  const [windowWidth, setWindowWidth] = useState(window.innerWidth);

  const fetchTransactions = useCallback(async () => {
    if (!currentUser?.uid) {
      setTransactions([]);
      return;
    }
    try {
      const data = await getTransactions(currentUser.uid);
      setTransactions(data || []);
    } catch (error) {
      console.error("Failed to load transactions:", error);
      setTransactions([]);
    }
  }, [currentUser?.uid]);

  useEffect(() => {
    fetchTransactions();

    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [fetchTransactions]);

  // --- GRANULAR DATA FILTERING & MATRIX PROCESSING ---
  const incomeItems = transactions.filter((item) => item.type === "income");
  const expenseItems = transactions.filter((item) => item.type === "expense");
  const scheduledItems = transactions.filter((item) => item.type === "scheduled");

  const totalIncome = incomeItems.reduce((acc, item) => acc + item.amount, 0);
  const totalExpense = expenseItems.reduce((acc, item) => acc + item.amount, 0);
  const netSavings = Math.max(Math.floor((totalIncome - totalExpense) * 0.4), 0);
  const liquidCash = Math.max((totalIncome - totalExpense) - netSavings, 0);

  // Advanced Analytics: Strategic breakdown of expenditures by title/category matching
  const categoryMap = {};
  expenseItems.forEach((item) => {
    const category = item.title.trim() || "Unclassified outlays";
    categoryMap[category] = (categoryMap[category] || 0) + item.amount;
  });

  const expenseLabels = Object.keys(categoryMap);
  const expenseData = Object.values(categoryMap);

  // --- CHART CONFIGURATIONS ---
  // A. Bar Chart: Macroscopic capital distribution comparison
  const barChartData = {
    labels: ["Income Inflow", "Capital Outflow", "Savings Reserve"],
    datasets: [
      {
        label: "Capital Matrix Status (INR)",
        data: [totalIncome, totalExpense, netSavings],
        backgroundColor: ["#16a34a", "#dc2626", "#2563eb"],
        borderWidth: 0,
      },
    ],
  };

  const barChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
    },
    scales: {
      y: { grid: { color: "#e2e8f0" }, ticks: { color: "#475569" } },
      x: { grid: { display: false }, ticks: { color: "#475569" } },
    },
  };

  // B. Doughnut Chart: Microscopic itemized expenditure distribution
  const doughnutChartData = {
    labels: expenseLabels.length > 0 ? expenseLabels : ["No expenditure logs logged"],
    datasets: [
      {
        data: expenseData.length > 0 ? expenseData : [1],
        backgroundColor: [
          "#ef4444", "#3b82f6", "#f59e0b", "#10b981", "#6366f1", "#a855f7", "#ec4899"
        ],
        borderWidth: 1,
        borderColor: "#ffffff",
      },
    ],
  };

  const doughnutChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: windowWidth < 480 ? "bottom" : "right",
        labels: { boxWidth: 12, font: { size: 11 } }
      }
    }
  };

  // --- DYNAMIC RESPONSIVE BREAKPOINT CONDITIONALS ---
  const isMobileLayout = windowWidth <= 960;

  // Plain Sharp Structured Styling Block Definition
  const containerBoxStyle = {
    background: "#ffffff",
    border: "1px solid #cbd5e1",
    borderRadius: "0px", 
    padding: isMobileLayout ? "20px" : "32px",
    boxShadow: "0 10px 25px -5px rgba(15, 23, 42, 0.03)",
    display: "flex",
    flexDirection: "column",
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
      {/* Sidebar Navigation Context Anchor */}
      <Sidebar />

      {/* Main Operations Analytic View Space */}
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

        {/* PAGE SUBHEADER HEADER SECTION */}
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
              Financial Diagnostics
            </h1>
            <p style={{ color: "#475569", margin: "4px 0 0 0", fontSize: isMobileLayout ? "14px" : "15px", lineHeight: "1.5" }}>
              Deep, mathematical breakdown of income distribution pools, itemized outflows, and upcoming scheduled pipelines.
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
            &larr; Control Panel Dashboard
          </button>
        </div>

        {/* ROW 1: TOP-LEVEL MACRO BREAKDOWN CHIPS */}
        <div 
          style={{ 
            display: "grid", 
            gridTemplateColumns: isMobileLayout ? "1fr" : "repeat(3, 1fr)", 
            gap: "24px", 
            marginBottom: "32px" 
          }}
        >
          <div style={containerBoxStyle}>
            <div style={{ display: "flex", justifyContent: "space-between", color: "#16a34a" }}>
              <span style={{ fontSize: "12px", fontWeight: "700" }}>LIQUID LIQUIDITY</span>
              <FaArrowTrendUp fontSize="20px" />
            </div>
            <h2 style={{ fontSize: isMobileLayout ? "24px" : "28px", fontWeight: "800", margin: "14px 0 4px 0" }}>₹ {liquidCash.toLocaleString()}</h2>
            <p style={{ color: "#64748b", margin: 0, fontSize: "13px" }}>Available capital excluding strict 40% reserves</p>
          </div>

          <div style={containerBoxStyle}>
            <div style={{ display: "flex", justifyContent: "space-between", color: "#2563eb" }}>
              <span style={{ fontSize: "12px", fontWeight: "700" }}>SAVINGS RATIO LOCK</span>
              <FaPiggyBank fontSize="20px" />
            </div>
            <h2 style={{ fontSize: isMobileLayout ? "24px" : "28px", fontWeight: "800", margin: "14px 0 4px 0" }}>40.0% Enforced</h2>
            <p style={{ color: "#64748b", margin: 0, fontSize: "13px" }}>Fixed systemic distribution coefficient parameters</p>
          </div>

          <div style={containerBoxStyle}>
            <div style={{ display: "flex", justifyContent: "space-between", color: "#f59e0b" }}>
              <span style={{ fontSize: "12px", fontWeight: "700" }}>BURNDOWN VELOCITY</span>
              <FaArrowTrendDown fontSize="20px" />
            </div>
            <h2 style={{ fontSize: isMobileLayout ? "24px" : "28px", fontWeight: "800", margin: "14px 0 4px 0" }}>
              {totalIncome > 0 ? ((totalExpense / totalIncome) * 100).toFixed(1) : "0.0"} %
            </h2>
            <p style={{ color: "#64748b", margin: 0, fontSize: "13px" }}>Percentage of total incoming cash burned out as expenses</p>
          </div>
        </div>

        {/* ROW 2: GRAPHICAL DATA RENDERING CHIPS */}
        <div 
          style={{ 
            display: "grid", 
            gridTemplateColumns: isMobileLayout ? "1fr" : "1.6fr 1.4fr", 
            gap: "32px", 
            marginBottom: "32px" 
          }}
        >
          {/* Main Bar Chart Panel Container */}
          <div style={containerBoxStyle}>
            <h3 style={{ margin: "0 0 24px 0", fontSize: "18px", fontWeight: "700" }}>Macroscopic Cash Vectors</h3>
            <div style={{ position: "relative", height: "260px", width: "100%" }}>
              <Bar data={barChartData} options={barChartOptions} />
            </div>
          </div>

          {/* Granular Expense Itemization Doughnut Chart Container */}
          <div style={containerBoxStyle}>
            <h3 style={{ margin: "0 0 8px 0", fontSize: "18px", fontWeight: "700" }}>Itemized Outflow Categories</h3>
            <p style={{ color: "#64748b", fontSize: "13px", margin: "0 0 24px 0" }}>Track exactly which specific ledger transactions match your greatest spending vectors.</p>
            <div style={{ position: "relative", height: "200px", width: "100%", maxWidth: "320px", margin: "0 auto" }}>
              <Doughnut data={doughnutChartData} options={doughnutChartOptions} />
            </div>
          </div>
        </div>

        {/* ROW 3: DETAILED LOOKFORWARD SCHEDULED LOGS TRACKER */}
        <div style={containerBoxStyle}>
          <div style={{ display: "flex", gap: "12px", alignItems: "center", marginBottom: "20px" }}>
            <FaCalendarDays style={{ color: "#2563eb", fontSize: "20px" }} />
            <h3 style={{ margin: 0, fontSize: "18px", fontWeight: "700" }}>Future Date-Scheduled Pipeline Logs</h3>
          </div>
          <p style={{ color: "#64748b", fontSize: "14px", margin: "0 0 24px 0", lineHeight: "1.5" }}>
            These entries are mapped on specific scheduling vectors. They do not calculate into your current live balance pool until their execution calendar timeline is met.
          </p>

          <div style={{ display: "flex", flexDirection: "column" }}>
            {scheduledItems.length === 0 ? (
              <div style={{ display: "flex", alignItems: "center", gap: "10px", background: "#f8fafc", padding: "16px", border: "1px dashed #cbd5e1" }}>
                <FaCircleInfo style={{ color: "#64748b", flexShrink: 0 }} />
                <p style={{ color: "#64748b", margin: 0, fontSize: "14px" }}>No automated target or future date scheduling logs detected inside current context parameters.</p>
              </div>
            ) : (
              scheduledItems.map((item) => (
                <div
                  key={item.id}
                  style={{
                    display: "flex",
                    flexDirection: isMobileLayout ? "column" : "row",
                    justifyContent: "space-between",
                    alignItems: isMobileLayout ? "flex-start" : "center",
                    padding: "16px 0",
                    borderBottom: "1px solid #e2e8f0",
                    gap: isMobileLayout ? "12px" : "0px"
                  }}
                >
                  <div>
                    <h4 style={{ margin: "0 0 4px 0", fontSize: "15px", fontWeight: "600", color: "#0f172a", wordBreak: "break-word" }}>
                      {item.title}
                    </h4>
                    <div style={{ display: "flex", gap: "12px", alignItems: "center", flexWrap: "wrap" }}>
                      <span style={{ fontSize: "11px", color: "#b45309", background: "#fef3c7", padding: "2px 6px", fontWeight: "700", textTransform: "uppercase" }}>
                        {item.status || "pending"}
                      </span>
                      <span style={{ color: "#94a3b8", fontSize: "12px" }}>&bull;</span>
                      <span style={{ color: "#64748b", fontSize: "13px", fontWeight: "500" }}>Target Execution: {item.date}</span>
                    </div>
                  </div>

                  <h4 style={{ margin: 0, fontSize: "16px", fontWeight: "700", color: "#2563eb", alignSelf: isMobileLayout ? "flex-end" : "center" }}>
                    ~ ₹ {item.amount.toLocaleString()}
                  </h4>
                </div>
              ))
            )}
          </div>
        </div>

      </div>
    </div>
  );
};

export default AnalyticsPage;