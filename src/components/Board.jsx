import Column from "./Column";

export default function Board({ tasks, onDeleteTask }) {
  return (
    <div
      style={{
        display: "flex",
        gap: "16px",
        alignItems: "flex-start",
        minHeight: "100%",
      }}
    >
      {Object.keys(tasks).map((col) => (
        <Column
          key={col}
          title={col}
          tasks={tasks[col]}
          onDeleteTask={onDeleteTask}
        />
      ))}
    </div>
  );
}
