export default function Topbar({ openModal }) {
  return (
    <div
      style={{
        height: "60px",
        background: "#fff",
        borderBottom: "1px solid #e5e7eb",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 20px",
        boxSizing: "border-box",
        boxShadow: "0 2px 4px rgba(0,0,0,0.05)",
      }}
    >
      <div>
        <button
          onClick={openModal}
          style={{
            marginRight: "10px",
            fontSize: "16px",
            padding: "6px 12px",
            borderRadius: "6px",
          }}
        >
          📝 Add Task
        </button>
        <button>Board</button>
        <button style={{ marginLeft: "10px" }}>Table</button>
      </div>
      <div>
        <input
          type="text"
          placeholder="Search..."
          style={{
            padding: "6px 10px",
            borderRadius: "6px",
            border: "1px solid #ddd",
          }}
        />
      </div>
    </div>
  );
}
