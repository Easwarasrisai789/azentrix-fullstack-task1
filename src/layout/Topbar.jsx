const Topbar = () => {
  return (
    <div
      className="topbar"
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "16px 0px",
        background: "transparent",
        borderBottom: "1px solid #cbd5e1", // Clean, visible systemic boundary line
        marginBottom: "20px",
      }}
    >
      <div>
        <p
          className="topbar-subtext"
          style={{
            margin: 0,
            fontSize: "14px",
            color: "#64748b", // Premium muted slate tracking text
            fontWeight: "600",
            letterSpacing: "0.5px",
            textTransform: "uppercase",
          }}
        >
          Operations Management Desk
        </p>
      </div>

      {/* System Status Tracker Badge */}
      <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
        <span
          style={{
            width: "8px",
            height: "8px",
            background: "#16a34a",
            borderRadius: "50%",
            display: "inline-block",
          }}
        />
        <span
          style={{
            fontSize: "13px",
            fontWeight: "700",
            color: "#1e293b",
            letterSpacing: "0.2px",
          }}
        >
          Secure Session
        </span>
      </div>
    </div>
  );
};

export default Topbar;