import TaskCard from "./TaskCard";

export default function Column({ title, tasks, onDeleteTask }) {
  return (
    <div
  style={{
    minWidth: "260px",
    background: "#f0f0f0",
    padding: "12px",
    borderRadius: "10px",
    display: "flex",
    flexDirection: "column",
    gap: "10px",
    minHeight: "400px", // ensures column is visible even if empty
  }}
>

      <h4>{title}</h4>

      {tasks.length === 0 && (
        <p style={{ fontSize: "12px", color: "#888" }}>No tasks</p>
      )}

      {tasks.map((task) => (
        <TaskCard
          key={task.id}
          task={task}
          onDelete={onDeleteTask}
        />
      ))}
    </div>
  );
}
