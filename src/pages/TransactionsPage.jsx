import { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

import Sidebar from "../layout/Sidebar";
import Topbar from "../layout/Topbar";
import { getTransactions, addTransaction, updateTransaction, deleteTransaction } from "../services/firestoreService"; 

import { 
  FaArrowTrendUp, 
  FaArrowTrendDown, 
  FaCalendarDays, 
  FaCoins,
  FaTrashCan,
  FaPencil 
} from "react-icons/fa6";

const TransactionsPage = () => {
  const navigate = useNavigate();
  const { currentUser } = useAuth();
  const [transactions, setTransactions] = useState([]);
  const [isInputFocused, setIsInputFocused] = useState(null);
  
  // Real-time Viewport Tracking for Screen Adaptations
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);

  // Form Field State Matrix
  const [editingId, setEditingId] = useState(null); 
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("income"); // income | expense | scheduled
  const [scheduledDate, setScheduledDate] = useState("");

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

  // Form Submit: Handles both creating a new entry AND updating an existing entry in Firebase
  const handleFormSubmit = async (e) => {
    e.preventDefault();
    if (!currentUser?.uid) return;
    
    // Generate precise current timestamp snapshots locally
    const now = new Date();
    const formattedDate = now.toISOString().split("T")[0]; // YYYY-MM-DD
    const formattedTime = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }); 

    const transactionPayload = {
      title,
      amount: Number(amount) || 0,
      type,
      // Saves unified Date + Time string format parameters to permanently prevent empty time slips
      date: type === "scheduled" ? scheduledDate : `${formattedDate} ${formattedTime}`,
      status: type === "scheduled" ? "pending" : "completed"
    };

    try {
      if (editingId) {
        // --- EDIT WORKFLOW FIXED ---
        await updateTransaction(editingId, transactionPayload);
        
        setTransactions(transactions.map(item => 
          item.id === editingId ? { ...item, ...transactionPayload } : item
        ));
        setEditingId(null);
        alert("Transaction updated successfully with timestamp!");
      } else {
        // --- ADD WORKFLOW ---
        await addTransaction(currentUser.uid, transactionPayload);
        setTransactions([{ id: Date.now().toString(), ...transactionPayload }, ...transactions]);
        alert(type === "scheduled" ? "Transaction scheduled successfully!" : "Ledger logged successfully with timestamp!");
      }
      
      // Sync with DB state
      await fetchTransactions();

      // Reset Form State Elements
      setTitle("");
      setAmount("");
      setScheduledDate("");
    } catch (error) {
      alert("System operation failed: " + error.message);
    }
  };

  // Populate form with existing data to trigger editing sequence
  const startEditWorkflow = (item) => {
    setEditingId(item.id);
    setTitle(item.title);
    setAmount(item.amount.toString());
    setType(item.type);
    
    if (item.type === "scheduled") {
      setScheduledDate(item.date);
    } else {
      // If editing an existing item, strips the trailing time stamp portion so it doesn't break the HTML date element input values
      setScheduledDate(item.date.split(" ")[0]);
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Completely wipe out an entry from the database collection
  const handleDeleteTransaction = async (id) => {
    if (window.confirm("Are you absolutely sure you want to remove this ledger entry?")) {
      try {
        // --- DELETE WORKFLOW FIXED ---
        await deleteTransaction(id);
        
        setTransactions(transactions.filter(item => item.id !== id));
        if (editingId === id) {
          setEditingId(null);
          setTitle("");
          setAmount("");
          setScheduledDate("");
        }
        alert("Transaction purged from database register.");
      } catch (error) {
        alert("Delete operational failure: " + error.message);
      }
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

  const selectStyle = {
    width: "100%",
    padding: "12px 14px",
    background: "#ffffff",
    border: "1px solid #cbd5e1",
    borderRadius: "0px",
    fontSize: "14px",
    color: "#0f172a",
    boxSizing: "border-box",
    marginBottom: "16px",
    outline: "none",
  };

  const miniControlActionBtnStyle = {
    background: "transparent",
    border: "none",
    cursor: "pointer",
    padding: "6px",
    fontSize: "14px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    transition: "color 0.15s ease",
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
              Transactions Register
            </h1>
            <p style={{ color: "#475569", margin: "4px 0 0 0", fontSize: isMobileLayout ? "14px" : "15px", lineHeight: "1.5" }}>
              Inject asset income, subtract expenditure outlays, or modify history registry parameters down below.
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

        <div 
          style={{ 
            display: "grid", 
            gridTemplateColumns: isMobileLayout ? "1fr" : "1.1fr 1.9fr", 
            gap: "32px" 
          }}
        >
          
          {/* COLUMN A: ADD / EDIT CONTROL INSTRUMENT FORM */}
          <div style={containerBoxStyle}>
            <div style={{ display: "flex", gap: "10px", alignItems: "center", marginBottom: "24px" }}>
              <FaCoins style={{ color: editingId ? "#eab308" : "#2563eb", fontSize: "20px" }} />
              <h3 style={{ margin: 0, fontSize: "18px", fontWeight: "700" }}>
                {editingId ? "Modify Existing Log" : "Execute Entry Log"}
              </h3>
            </div>

            <form onSubmit={handleFormSubmit}>
              <label style={{ display: "block", fontSize: "12px", fontWeight: "700", marginBottom: "6px", color: "#334155" }}>
                TRANSACTION TITLE OR PURPOSE
              </label>
              <input
                type="text"
                placeholder="e.g., Monthly Contract Fee"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                onFocus={() => setIsInputFocused("title")}
                onBlur={() => setIsInputFocused(null)}
                required
                style={getInputStyle("title")}
              />

              <label style={{ display: "block", fontSize: "12px", fontWeight: "700", marginBottom: "6px", color: "#334155" }}>
                CAPITAL AMOUNT (INR)
              </label>
              <input
                type="number"
                placeholder="₹ Amount"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                onFocus={() => setIsInputFocused("amount")}
                onBlur={() => setIsInputFocused(null)}
                required
                style={getInputStyle("amount")}
              />

              <label style={{ display: "block", fontSize: "12px", fontWeight: "700", marginBottom: "6px", color: "#334155" }}>
                CLASSIFICATION OPERATOR TYPE
              </label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value)}
                style={selectStyle}
              >
                <option value="income">Add Money (+ Income)</option>
                <option value="expense">Remove Money (- Expense)</option>
                <option value="scheduled">Schedule Future Tracking Event</option>
              </select>

              {type === "scheduled" && (
                <div style={{ marginTop: "4px" }}>
                  <label style={{ display: "block", fontSize: "12px", fontWeight: "700", marginBottom: "6px", color: "#2563eb" }}>
                    TARGET TRACKING TIMELINE EXECUTION DATE
                  </label>
                  <input
                    type="date"
                    value={scheduledDate}
                    onChange={(e) => setScheduledDate(e.target.value)}
                    onFocus={() => setIsInputFocused("date")}
                    onBlur={() => setIsInputFocused(null)}
                    required
                    style={getInputStyle("date")}
                  />
                </div>
              )}

              <button
                type="submit"
                style={{
                  width: "100%",
                  background: editingId ? "#eab308" : "#0f172a",
                  color: editingId ? "#0f172a" : "#ffffff",
                  border: "none",
                  padding: "14px",
                  borderRadius: "0px",
                  cursor: "pointer",
                  fontSize: "14px",
                  fontWeight: "700",
                  letterSpacing: "0.3px",
                  marginTop: "8px",
                  boxShadow: "0 4px 12px rgba(15, 23, 42, 0.1)",
                }}
              >
                {editingId ? "Save Structural Modification" : "Commit Entry Log"}
              </button>

              {editingId && (
                <button
                  type="button"
                  onClick={() => {
                    setEditingId(null);
                    setTitle("");
                    setAmount("");
                    setScheduledDate("");
                  }}
                  style={{
                    width: "100%",
                    background: "transparent",
                    color: "#64748b",
                    border: "1px solid #cbd5e1",
                    padding: "12px",
                    borderRadius: "0px",
                    cursor: "pointer",
                    fontSize: "13px",
                    fontWeight: "600",
                    marginTop: "12px",
                  }}
                >
                  Cancel Edit
                </button>
              )}
            </form>
          </div>

          {/* COLUMN B: SYSTEM REGISTER LOGS HISTORY LIST */}
          <div style={containerBoxStyle}>
            <h3 style={{ margin: "0 0 24px 0", fontSize: "18px", fontWeight: "700" }}>System History Register</h3>

            <div style={{ display: "flex", flexDirection: "column" }}>
              {transactions.length === 0 ? (
                <p style={{ color: "#64748b", padding: "16px 0", margin: 0 }}>No active transaction logs verified in this view space frame.</p>
              ) : (
                transactions.map((item) => (
                  <div
                    key={item.id}
                    style={{
                      display: "flex",
                      flexDirection: isMobileLayout ? "column" : "row",
                      justifyContent: "space-between",
                      alignItems: isMobileLayout ? "flex-start" : "center",
                      padding: "18px 0",
                      borderBottom: "1px solid #e2e8f0",
                      background: editingId === item.id ? "rgba(234, 179, 8, 0.03)" : "transparent",
                      gap: isMobileLayout ? "14px" : "0px"
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "16px", width: isMobileLayout ? "100%" : "auto" }}>
                      <div
                        style={{
                          background: item.type === "income" 
                            ? "rgba(22, 163, 74, 0.1)" 
                            : item.type === "expense" 
                            ? "rgba(220, 38, 38, 0.1)" 
                            : "rgba(37, 99, 235, 0.1)",
                          color: item.type === "income" ? "#16a34a" : item.type === "expense" ? "#dc2626" : "#2563eb",
                          width: "40px",
                          height: "40px",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          flexShrink: 0
                        }}
                      >
                        {item.type === "income" ? <FaArrowTrendUp /> : item.type === "expense" ? <FaArrowTrendDown /> : <FaCalendarDays />}
                      </div>

                      <div style={{ minWidth: 0 }}>
                        <h4 style={{ margin: "0 0 4px 0", fontSize: "15px", fontWeight: "600", color: "#0f172a", wordBreak: "break-word" }}>
                          {item.title}
                        </h4>
                        <div style={{ display: "flex", gap: "12px", alignItems: "center", flexWrap: "wrap" }}>
                          <span style={{ color: "#64748b", fontSize: "11px", textTransform: "uppercase", fontWeight: "700", letterSpacing: "0.5px" }}>
                            {item.type}
                          </span>
                          <span style={{ color: "#94a3b8", fontSize: "12px" }}>&bull;</span>
                          <span style={{ color: "#64748b", fontSize: "12px" }}>{item.date}</span>
                        </div>
                      </div>
                    </div>

                    <div style={{ display: "flex", width: isMobileLayout ? "100%" : "auto", justifyContent: "space-between", alignItems: "center", gap: "24px" }}>
                      <div style={{ textAlign: isMobileLayout ? "left" : "right" }}>
                        <h4
                          style={{
                            margin: "0 0 4px 0",
                            fontSize: "16px",
                            fontWeight: "700",
                            color: item.type === "income" ? "#16a34a" : item.type === "expense" ? "#dc2626" : "#2563eb",
                          }}
                        >
                          {item.type === "income" ? "+" : item.type === "expense" ? "-" : "~"} ₹ {Number(item.amount).toLocaleString()}
                        </h4>
                        <span
                          style={{
                            fontSize: "11px",
                            fontWeight: "700",
                            textTransform: "uppercase",
                            padding: "2px 6px",
                            background: item.status === "pending" ? "#fef3c7" : "#f0fdf4",
                            color: item.status === "pending" ? "#d97706" : "#16a34a",
                          }}
                        >
                          {item.status || "completed"}
                        </span>
                      </div>

                      <div style={{ display: "flex", gap: "4px", borderLeft: "1px solid #cbd5e1", paddingLeft: "12px" }}>
                        <button 
                          style={{ ...miniControlActionBtnStyle, color: "#64748b" }}
                          onClick={() => startEditWorkflow(item)}
                          title="Edit Transaction Entry"
                        >
                          <FaPencil />
                        </button>
                        <button 
                          style={{ ...miniControlActionBtnStyle, color: "#64748b" }}
                          onClick={() => handleDeleteTransaction(item.id)}
                          title="Purge Transaction Entry"
                        >
                          <FaTrashCan />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TransactionsPage;