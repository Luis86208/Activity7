import { useEffect, useState } from "react";
import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import Board from "./components/Board";
import AddTaskModal from "./components/AddTaskModal";

const API_URL = "http://localhost:3000/tasks";

export default function App() {
  const [tasks, setTasks] = useState({
    Research: [],
    "Content Brief": [],
    Production: [],
    Review: [],
  });

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentColumn, setCurrentColumn] = useState("Research");


  const fetchTasks = async () => {
    try {
      const res = await fetch(API_URL);
      const data = await res.json();

      const grouped = {
        Research: [],
        "Content Brief": [],
        Production: [],
        Review: [],
      };

      data.forEach((task) => {
        if (grouped[task.column]) grouped[task.column].push(task);
      });

      setTasks(grouped);
    } catch (err) {
      console.error("Fetch failed:", err);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // Add new task
  const handleAddTask = async (task) => {
    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(task),
      });

      if (!res.ok) throw new Error("Failed to add task");

      const newTask = await res.json();

      // Add task to correct column
      setTasks((prev) => ({
        ...prev,
        [newTask.column]: [...prev[newTask.column], newTask],
      }));

      setIsModalOpen(false);
    } catch (err) {
      console.error(err);
      alert("Task failed to save");
    }
  };

  // Delete task
  const handleDeleteTask = (id, column) => {
    setTasks((prev) => ({
      ...prev,
      [column]: prev[column].filter((t) => t.id !== id),
    }));
  };

  return (
    <div style={{ display: "flex", height: "100vh", overflow: "hidden" }}>
      <Sidebar />

      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          height: "100%",
        }}
      >
        <Topbar openModal={() => setIsModalOpen(true)} />

        <div
          style={{
            flex: 1,
            background: "#f4f6f8",
            padding: "20px",
            overflowX: "auto",
            overflowY: "auto",
          }}
        >
          <Board tasks={tasks} onDeleteTask={handleDeleteTask} />
        </div>
      </div>

      {isModalOpen && (
        <AddTaskModal
          column={currentColumn}
          onClose={() => setIsModalOpen(false)}
          onAdd={handleAddTask}
        />
      )}
    </div>
  );
}
