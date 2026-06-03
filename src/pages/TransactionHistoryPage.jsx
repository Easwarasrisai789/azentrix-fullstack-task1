import { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";

import Sidebar from "../layout/Sidebar";
import Topbar from "../layout/Topbar";
import { getTransactions, updateTransaction, deleteTransaction } from "../services/firestoreService";
import { useAuth } from "../context/AuthContext"; 

// Core high-fidelity PDF generator engine modules
import jsPDF from "jspdf"; 
import autoTable from "jspdf-autotable"; 

import { 
  FaArrowTrendUp, 
  FaArrowTrendDown, 
  FaCalendarDays, 
  FaCoins,
  FaTrashCan,
  FaPencil,
  FaArrowLeft,
  FaFilePdf,
  FaFilter
} from "react-icons/fa6";

const TransactionHistoryPage = () => {
  const navigate = useNavigate();
  const { currentUser } = useAuth() || {}; 
  const [transactions, setTransactions] = useState([]);
  const [filteredTransactions, setFilteredTransactions] = useState([]);
  const [isInputFocused, setIsInputFocused] = useState(null);
  
  // Real-time Viewport Tracking for Fluid Responsive Layout Adjustments
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);

  // Filter Dropdown States
  const [selectedMonth, setSelectedMonth] = useState("all");
  const [selectedYear, setSelectedYear] = useState("all");

  // Form Inline Modifier States
  const [editingId, setEditingId] = useState(null); 
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("income"); 
  const [scheduledDate, setScheduledDate] = useState("");

  const fetchTransactions = useCallback(async () => {
    if (!currentUser?.uid) {
      setTransactions([]);
      setFilteredTransactions([]);
      return;
    }
    try {
      const data = await getTransactions(currentUser.uid);
      const sortedData = data || [];
      setTransactions(sortedData);
      setFilteredTransactions(sortedData);
    } catch (error) {
      console.error("Failed to load transactions:", error);
      setTransactions([]);
      setFilteredTransactions([]);
    }
  }, [currentUser?.uid]);

  useEffect(() => {
    fetchTransactions();

    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [fetchTransactions]);

  // --- FILTER MATRIX INTERCEPTOR ---
  useEffect(() => {
    let result = [...transactions];

    if (selectedMonth !== "all") {
      result = result.filter((item) => {
        const monthComponent = item.date.split("-")[1];
        return monthComponent === selectedMonth;
      });
    }

    if (selectedYear !== "all") {
      result = result.filter((item) => {
        const yearComponent = item.date.split("-")[0];
        return yearComponent === selectedYear;
      });
    }

    setFilteredTransactions(result);
  }, [selectedMonth, selectedYear, transactions]);

  const availableYears = [...new Set(transactions.map(item => item.date.split("-")[0]))].sort((a, b) => b - a);

  // --- DYNAMIC RE-DESIGNED PDF GENERATION ENGINE ---
  const handleDownloadPDF = () => {
    if (filteredTransactions.length === 0) {
      alert("No ledger records discovered in current filtered parameters to target a PDF compile.");
      return;
    }

    const doc = new jsPDF();
    
    // Exact user info mapping configurations
    const operatorName = currentUser?.displayName || currentUser?.email || "Account User";
    const operatorEmail = currentUser?.email || "";

    // 1. TOP BORDER DESIGN BOX & COMPANY NAME
    doc.setDrawColor("#0f172a"); 
    doc.setLineWidth(1.5);
    doc.rect(12, 12, 186, 36); 

    doc.setFont("Helvetica", "bold");
    doc.setFontSize(18);
    doc.setTextColor("#0f172a"); 
    doc.text("FinVista Corporate Ledger", 18, 22);

    // Render User Personal Identity Details split into two neat separate rows
    doc.setFont("Helvetica", "bold");
    doc.setFontSize(9);
    doc.setTextColor("#334155"); 
    doc.text(`Account User:`, 18, 29);
    
    doc.setFont("Helvetica", "normal");
    doc.setTextColor("#475569"); 
    doc.text(`${operatorName}`, 41, 29); // Line 1: User Profile Name
    doc.text(`${operatorEmail}`, 41, 34); // Line 2: Account Registered Email ID

    doc.setFont("Helvetica", "normal");
    doc.setTextColor("#475569"); 
    doc.text(`Timeline Scope: Month [${selectedMonth}] | Year [${selectedYear}]`, 18, 43);
    doc.text(`Generated: ${new Date().toLocaleDateString()}`, 145, 43);

    // 2. SUMMARY COUNTER METRICS
    const totalInc = filteredTransactions.filter(t => t.type === "income").reduce((a, b) => a + b.amount, 0);
    const totalExp = filteredTransactions.filter(t => t.type === "expense").reduce((a, b) => a + b.amount, 0);

    doc.setFont("Helvetica", "bold");
    doc.setFontSize(10);
    doc.setTextColor("#16a34a"); 
    doc.text(`Total Inflows (+): INR ${totalInc.toLocaleString()}`, 14, 56);
    doc.setTextColor("#dc2626"); 
    doc.text(`Total Outflows (-): INR ${totalExp.toLocaleString()}`, 110, 56);

    // 3. TABLE GRID CONFIGURATION 
    const tableHeaders = [["S.No.", "Title / Purpose", "Execution Date/Time", "Classification", "Net Capital Amount"]];
    const tableRows = filteredTransactions.map((item, index) => {
      const displaySign = item.type === "income" ? "+" : item.type === "expense" ? "-" : "~";
      
      const cleanDate = item.date ? item.date.trim() : "";
      const transactionTimestamp = cleanDate.length <= 10 ? `${cleanDate} (No Time)` : cleanDate;

      return [
        index + 1, 
        item.title,
        transactionTimestamp, 
        item.type.toUpperCase(),
        `${displaySign} Rs. ${item.amount.toLocaleString()}`
      ];
    });

    // 4. GENERATE CLEAN SYSTEM TABLE
    autoTable(doc, {
      startY: 62, 
      head: tableHeaders,
      body: tableRows,
      theme: "grid", 
      headStyles: { fillColor: "#0f172a", textColor: "#ffffff", fontStyle: "bold", cellPadding: 4 },
      styles: { font: "Helvetica", fontSize: 9, cellPadding: 3.5, textColor: "#0f172a" },
      columnStyles: {
        0: { cellWidth: 15, halign: "center" }, 
        1: { cellWidth: 60 },                   
        2: { cellWidth: 45, halign: "center" }, 
        3: { cellWidth: 26, halign: "center" }, 
        4: { cellWidth: 40, halign: "right" }   
      }
    });

    doc.save(`FinVista_Statement_${selectedYear}_${selectedMonth}.pdf`);
  };

  const handleUpdateSubmit = async (e) => {
    e.preventDefault();

    const now = new Date();
    const formattedDate = now.toISOString().split("T")[0]; 
    const formattedTime = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }); 

    const transactionPayload = {
      title,
      amount: parseFloat(amount),
      type,
      date: type === "scheduled" ? scheduledDate : `${formattedDate} ${formattedTime}`,
      status: type === "scheduled" ? "pending" : "completed"
    };

    try {
      if (updateTransaction) {
        await updateTransaction(editingId, transactionPayload);
      }
      setEditingId(null);
      setTitle("");
      setAmount("");
      setScheduledDate("");
      alert("Ledger record adjusted successfully with timestamp!");
      await fetchTransactions(); 
    } catch (error) {
      alert("Operational modifier failure: " + error.message);
    }
  };

  const startEditWorkflow = (item) => {
    setEditingId(item.id);
    setTitle(item.title);
    setAmount(item.amount.toString());
    setType(item.type);
    setScheduledDate(item.type === "scheduled" ? item.date.split(" ")[0] : ""); 
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDeleteTransaction = async (id) => {
    if (window.confirm("Are you certain you want to purge this row entry?")) {
      try {
        if (deleteTransaction) {
          await deleteTransaction(id);
        }
        setTransactions(transactions.filter(item => item.id !== id));
        if (editingId === id) setEditingId(null);
        alert("Entry tracking logs removed successfully.");
      } catch (error) {
        alert("System drop error: " + error.message);
      }
    }
  };

  // --- DYNAMIC RESPONSIVE BREAKPOINT CONDITIONALS ---
  const isMobileLayout = windowWidth <= 960;

  const containerBoxStyle = {
    background: "#ffffff",
    border: "1px solid #cbd5e1",
    borderRadius: "0px", 
    padding: isMobileLayout ? "20px" : "32px",
    boxShadow: "0 10px 25px -5px rgba(15, 23, 42, 0.04)",
    marginBottom: "32px",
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
    boxSizing: "border-box",
    outline: "none",
  });

  const filterSelectStyle = {
    padding: "10px 14px",
    background: "#ffffff",
    border: "1px solid #cbd5e1",
    borderRadius: "0px",
    fontSize: "14px",
    color: "#0f172a",
    outline: "none",
    cursor: "pointer",
    minWidth: isMobileLayout ? "100%" : "140px",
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
          fontFamily: "'Inter', sans-serif",
          boxSizing: "border-box",
          overflowX: "hidden"
        }}
      >
        <Topbar />

        <div 
          style={{ 
            marginBottom: "32px", 
            display: "flex", 
            flexDirection: isMobileLayout ? "column" : "row",
            justifyContent: "space-between", 
            alignItems: isMobileLayout ? "flex-start" : "center",
            gap: isMobileLayout ? "20px" : "0px"
          }}
        >
          <div>
            <h1 style={{ fontSize: isMobileLayout ? "26px" : "32px", fontWeight: "800", margin: 0, letterSpacing: "-1px" }}>Complete Ledger History</h1>
            <p style={{ color: "#475569", margin: "4px 0 0 0", fontSize: isMobileLayout ? "14px" : "15px", lineHeight: "1.5" }}>Master history registry mapping vectors with built-in sandbox engine statement compilers.</p>
          </div>
          <button 
            onClick={() => navigate("/transactions")} 
            style={{ 
              background: "transparent", 
              border: "1px solid #cbd5e1", 
              color: "#334155", 
              padding: "10px 20px", 
              borderRadius: "0px", 
              cursor: "pointer", 
              fontWeight: "600", 
              fontSize: "14px", 
              display: "flex", 
              alignItems: "center", 
              justifyContent: "center",
              gap: "8px",
              width: isMobileLayout ? "100%" : "auto"
            }}
          >
            <FaArrowLeft /> Back to Transactions
          </button>
        </div>

        {/* INLINE DOCUMENT MODIFIER WORKSPACE */}
        {editingId && (
          <div style={containerBoxStyle}>
            <div style={{ display: "flex", gap: "10px", alignItems: "center", marginBottom: "20px" }}>
              <FaCoins style={{ color: "#eab308", fontSize: "20px" }} />
              <h3 style={{ margin: 0, fontSize: "18px", fontWeight: "700" }}>Modify Selected Document Entry</h3>
            </div>
            <form onSubmit={handleUpdateSubmit} style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "16px", alignItems: "end" }}>
              <div>
                <label style={{ display: "block", fontSize: "11px", fontWeight: "700", marginBottom: "6px", color: "#475569" }}>ENTRY PURPOSE</label>
                <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} required style={{ ...getInputStyle("editTitle"), marginBottom: "16px" }} onFocus={() => setIsInputFocused("editTitle")} onBlur={() => setIsInputFocused(null)} />
              </div>
              <div>
                <label style={{ display: "block", fontSize: "11px", fontWeight: "700", marginBottom: "6px", color: "#475569" }}>VALUE AMOUNT (INR)</label>
                <input type="number" value={amount} onChange={(e) => setAmount(e.target.value)} required style={{ ...getInputStyle("editAmount"), marginBottom: "16px" }} onFocus={() => setIsInputFocused("editAmount")} onBlur={() => setIsInputFocused(null)} />
              </div>
              <div>
                <label style={{ display: "block", fontSize: "11px", fontWeight: "700", marginBottom: "6px", color: "#475569" }}>CLASSIFICATION OPERATOR</label>
                <select value={type} onChange={(e) => setType(e.target.value)} style={{ ...getInputStyle("editType"), marginBottom: "16px", cursor: "pointer" }}>
                  <option value="income">Income (+)</option>
                  <option value="expense">Expense (-)</option>
                  <option value="scheduled">Scheduled (~)</option>
                </select>
              </div>
              {type === "scheduled" && (
                <div>
                  <label style={{ display: "block", fontSize: "11px", fontWeight: "700", marginBottom: "6px", color: "#2563eb" }}>TIMELINE RUN DATE</label>
                  <input type="date" value={scheduledDate} onChange={(e) => setScheduledDate(e.target.value)} required style={{ ...getInputStyle("editDate"), marginBottom: "16px" }} onFocus={() => setIsInputFocused("editDate")} onBlur={() => setIsInputFocused(null)} />
                </div>
              )}
              <div style={{ display: "flex", gap: "10px", marginBottom: "16px" }}>
                <button type="submit" style={{ flex: 1, padding: "12px", background: "#eab308", color: "#0f172a", fontWeight: "700", border: "none", cursor: "pointer" }}>Save</button>
                <button type="button" onClick={() => setEditingId(null)} style={{ flex: 1, padding: "12px", background: "transparent", color: "#64748b", border: "1px solid #cbd5e1", cursor: "pointer" }}>Cancel</button>
              </div>
            </form>
          </div>
        )}

        {/* ADMINISTRATIVE CONTROLS INTERFACING BAR */}
        <div style={{ ...containerBoxStyle, padding: isMobileLayout ? "20px" : "20px 32px", display: "flex", flexDirection: isMobileLayout ? "column" : "row", justifyContent: "space-between", alignItems: isMobileLayout ? "stretch" : "center", gap: "20px" }}>
          <div style={{ display: "flex", flexDirection: isMobileLayout ? "column" : "row", alignItems: isMobileLayout ? "stretch" : "center", gap: "16px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "8px", color: "#475569", fontWeight: "700", fontSize: "14px" }}>
              <FaFilter /> <span>FILTER REGISTRY:</span>
            </div>
            <div style={{ display: "flex", gap: "12px", flexDirection: isMobileLayout ? "column" : "row" }}>
              <select value={selectedMonth} onChange={(e) => setSelectedMonth(e.target.value)} style={filterSelectStyle}>
                <option value="all">All Months</option>
                <option value="01">January</option><option value="02">February</option><option value="03">March</option>
                <option value="04">April</option><option value="05">May</option><option value="06">June</option>
                <option value="07">July</option><option value="08">August</option><option value="09">September</option>
                <option value="10">October</option><option value="11">November</option><option value="12">December</option>
              </select>
              <select value={selectedYear} onChange={(e) => setSelectedYear(e.target.value)} style={filterSelectStyle}>
                <option value="all">All Years</option>
                {availableYears.map(year => <option key={year} value={year}>{year}</option>)}
              </select>
            </div>
          </div>

          <button
            onClick={handleDownloadPDF}
            style={{
              background: "#dc2626", 
              color: "#ffffff",
              border: "none",
              padding: "11px 22px",
              borderRadius: "0px",
              fontWeight: "600",
              fontSize: "14px",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "10px",
              width: isMobileLayout ? "100%" : "auto",
              boxShadow: "0 4px 12px rgba(220, 38, 38, 0.12)"
            }}
            onMouseEnter={(e) => e.currentTarget.style.background = "#b91c1c"}
            onMouseLeave={(e) => e.currentTarget.style.background = "#dc2626"}
          >
            <FaFilePdf /> Export Filtered Statement PDF
          </button>
        </div>

        {/* GRID LAYOUT DATA TABLE DISPLAY FRAME */}
        <div style={containerBoxStyle}>
          <div style={{ display: "flex", flexDirection: "column" }}>
            
            {/* Headers are only rendered on desktop to save mobile view bounds layout space */}
            {!isMobileLayout && (
              <div style={{ display: "flex", justifyContent: "space-between", paddingBottom: "14px", borderBottom: "2px solid #0f172a", fontWeight: "700", fontSize: "13px", color: "#475569" }}>
                <span style={{ width: "40%" }}>TRANSACTION LOG DETAILS</span>
                <span style={{ width: "20%", textAlign: "center" }}>OPERATOR</span>
                <span style={{ width: "20%", textAlign: "right" }}>CAPITAL MATRIX VALUE</span>
                <span style={{ width: "20%", textAlign: "right", paddingRight: "12px" }}>SYSTEM ACTIONS</span>
              </div>
            )}

            {filteredTransactions.length === 0 ? (
              <p style={{ color: "#64748b", padding: "32px 0", textAlign: "center", margin: 0 }}>No dynamic historical data sets matched your structural filters.</p>
            ) : (
              filteredTransactions.map((item) => (
                <div 
                  key={item.id} 
                  style={{ 
                    display: "flex", 
                    flexDirection: isMobileLayout ? "column" : "row",
                    justifyContent: "space-between", 
                    alignItems: isMobileLayout ? "flex-start" : "center", 
                    padding: "20px 0", 
                    borderBottom: "1px solid #e2e8f0",
                    gap: isMobileLayout ? "16px" : "0px"
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: "16px", width: isMobileLayout ? "100%" : "40%" }}>
                    <div style={{ background: item.type === "income" ? "rgba(22, 163, 74, 0.1)" : item.type === "expense" ? "rgba(220, 38, 38, 0.1)" : "rgba(37, 99, 235, 0.1)", color: item.type === "income" ? "#16a34a" : item.type === "expense" ? "#dc2626" : "#2563eb", width: "38px", height: "38px", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                      {item.type === "income" ? <FaArrowTrendUp /> : item.type === "expense" ? <FaArrowTrendDown /> : <FaCalendarDays />}
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <h4 style={{ margin: "0 0 4px 0", fontSize: "15px", fontWeight: "600", color: "#0f172a", wordBreak: "break-word" }}>{item.title}</h4>
                      <span style={{ color: "#94a3b8", fontSize: "12px" }}>Logged Timeline: {item.date}</span>
                    </div>
                  </div>

                  <div style={{ width: isMobileLayout ? "100%" : "20%", textAlign: isMobileLayout ? "left" : "center" }}>
                    <span style={{ fontSize: "11px", fontWeight: "700", textTransform: "uppercase", padding: "4px 10px", background: item.type === "income" ? "#f0fdf4" : item.type === "expense" ? "#fef2f2" : "#eff6ff", color: item.type === "income" ? "#16a34a" : item.type === "expense" ? "#dc2626" : "#2563eb" }}>{item.type}</span>
                  </div>

                  <div style={{ width: isMobileLayout ? "100%" : "20%", textAlign: isMobileLayout ? "left" : "right", display: "flex", flexDirection: isMobileLayout ? "row" : "column", justifyContent: isMobileLayout ? "space-between" : "flex-start", alignItems: isMobileLayout ? "center" : "flex-end" }}>
                    <h4 style={{ margin: "0 0 4px 0", fontSize: "16px", fontWeight: "700", color: item.type === "income" ? "#16a34a" : item.type === "expense" ? "#dc2626" : "#2563eb" }}>
                      {item.type === "income" ? "+" : item.type === "expense" ? "-" : "~"} ₹ {item.amount.toLocaleString()}
                    </h4>
                    <span style={{ fontSize: "10px", fontWeight: "700", textTransform: "uppercase", color: item.status === "pending" ? "#d97706" : "#16a34a" }}>{item.status || "completed"}</span>
                  </div>

                  <div style={{ width: isMobileLayout ? "100%" : "20%", display: "flex", gap: "16px", justifyContent: isMobileLayout ? "flex-start" : "flex-end", paddingRight: isMobileLayout ? "0px" : "16px", borderTop: isMobileLayout ? "1px dashed #e2e8f0" : "none", paddingTop: isMobileLayout ? "12px" : "0px" }}>
                    <button style={{ background: "transparent", border: "none", cursor: "pointer", color: "#64748b", padding: isMobileLayout ? "4px" : "0px" }} onClick={() => startEditWorkflow(item)}><FaPencil /> Edit</button>
                    <button style={{ background: "transparent", border: "none", cursor: "pointer", color: "#ef4444", padding: isMobileLayout ? "4px" : "0px" }} onClick={() => handleDeleteTransaction(item.id)}><FaTrashCan /> Delete</button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TransactionHistoryPage;