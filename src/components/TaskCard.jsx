export default function TaskCard({ task, onDelete }) {
  const handleDelete = async () => {
    if (!confirm("Are you sure you want to delete this task?")) return;

    try {
      const res = await fetch(`http://localhost:3000/tasks/${task.id}`, {
        method: "DELETE",
      });

      if (!res.ok) throw new Error("Failed to delete task");

      onDelete(task.id, task.column);
    } catch (err) {
      console.error(err);
      alert("Failed to delete task. Check your server.");
    }
  };

  return (
    <div
      style={{
        background: "#fff",
        padding: "10px",
        borderRadius: "8px",
        boxShadow: "0 4px 10px rgba(0,0,0,0.08)",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <h5 style={{ marginBottom: "6px" }}>{task.title}</h5>
      <p style={{ fontSize: "12px", margin: "4px 0" }}>📅 Due: {task.due}</p>
      <p style={{ fontSize: "12px", margin: "4px 0" }}>📊 Progress: {task.progress}</p>
      <span
        style={{
          fontSize: "11px",
          padding: "2px 6px",
          borderRadius: "6px",
          background: "#e0e0e0",
          width: "fit-content",
        }}
      >
        {task.status}
      </span>

      <div style={{ marginTop: "8px", textAlign: "right" }}>
        <button
          onClick={handleDelete}
          style={{
            padding: "4px 8px",
            fontSize: "11px",
            borderRadius: "6px",
            border: "none",
            background: "#ff4d4f",
            color: "#fff",
            cursor: "pointer",
          }}
        >
          Delete
        </button>
      </div>
    </div>
  );
}
