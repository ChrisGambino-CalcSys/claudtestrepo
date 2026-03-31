import { useTaskStore } from "./useTaskStore";
import { TaskInput } from "./components/TaskInput";
import { TaskList } from "./components/TaskList";

export default function App() {
  const { tasks, addTask, deleteTask, reorder } = useTaskStore();

  return (
    <div style={pageStyle}>
      <div style={cardStyle}>
        <header style={headerStyle}>
          <h1 style={titleStyle}>Task Manager</h1>
          <span style={countStyle}>
            {tasks.length} {tasks.length === 1 ? "task" : "tasks"}
          </span>
        </header>
        <TaskInput onAdd={addTask} />
        <TaskList tasks={tasks} onDelete={deleteTask} onReorder={reorder} />
      </div>
    </div>
  );
}

const pageStyle: React.CSSProperties = {
  minHeight: "100vh",
  background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
  display: "flex",
  alignItems: "flex-start",
  justifyContent: "center",
  padding: "48px 16px",
  fontFamily: "'Inter', 'Segoe UI', system-ui, sans-serif",
};

const cardStyle: React.CSSProperties = {
  width: "100%",
  maxWidth: "560px",
  background: "#f8fafc",
  borderRadius: "20px",
  padding: "32px",
  boxShadow: "0 24px 64px rgba(0,0,0,0.18)",
};

const headerStyle: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  marginBottom: "24px",
};

const titleStyle: React.CSSProperties = {
  fontSize: "24px",
  fontWeight: 700,
  color: "#1e293b",
  margin: 0,
};

const countStyle: React.CSSProperties = {
  fontSize: "13px",
  fontWeight: 600,
  color: "#6366f1",
  background: "#eef2ff",
  padding: "4px 10px",
  borderRadius: "20px",
};
