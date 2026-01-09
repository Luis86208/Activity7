import { useState } from "react";

export default function AddTaskModal({ column, onClose, onAdd }) {
  const [title, setTitle] = useState("");
  const [due, setDue] = useState("");
  const [status, setStatus] = useState("Open");
  const [progress, setProgress] = useState("0%");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title) return alert("Please enter task title");

    onAdd({ title, column, due, status, progress });

    // reset fields
    setTitle("");
    setDue("");
    setStatus("Open");
    setProgress("0%");
  };

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.4)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 1000,
      }}
    >
      <form
        onSubmit={handleSubmit}
        style={{
          background: "#fff",
          padding: "20px",
          borderRadius: "12px",
          width: "320px",
          display: "flex",
          flexDirection: "column",
          gap: "10px",
        }}
      >
        <h3>📝 Add Task ({column})</h3>

        <input
          type="text"
          placeholder="Task title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={{ padding: "8px" }}
        />

        <input
          type="date"
          value={due}
          onChange={(e) => setDue(e.target.value)}
          style={{ padding: "8px" }}
        />

        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="Open">Open</option>
          <option value="In-progress">In-progress</option>
          <option value="Important">Important</option>
          <option value="Urgent">Urgent</option>
        </select>

        <input
          type="text"
          placeholder="Progress (e.g. 50%)"
          value={progress}
          onChange={(e) => setProgress(e.target.value)}
        />

        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <button type="button" onClick={onClose}>
            Cancel
          </button>
          <button type="submit">Add</button>
        </div>
      </form>
    </div>
  );
}
