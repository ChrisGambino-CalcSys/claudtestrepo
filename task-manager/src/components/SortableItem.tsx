import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import type { Task } from "../types";

interface Props {
  task: Task;
  index: number;
  onDelete: (id: string) => void;
  isDragging?: boolean;
}

export function SortableItem({ task, index, onDelete, isDragging = false }: Props) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging: isSortableDragging,
  } = useSortable({ id: task.id });

  const style: React.CSSProperties = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isSortableDragging ? 0.35 : 1,
    display: "flex",
    alignItems: "center",
    gap: "12px",
    background: "#fff",
    border: isDragging ? "2px solid #6366f1" : "2px solid #e2e8f0",
    borderRadius: "12px",
    padding: "14px 16px",
    marginBottom: "10px",
    boxShadow: isDragging ? "0 8px 24px rgba(99,102,241,0.18)" : "0 1px 3px rgba(0,0,0,0.06)",
    userSelect: "none",
  };

  return (
    <div ref={setNodeRef} style={style}>
      <button
        style={handleStyle}
        {...attributes}
        {...listeners}
        aria-label="Drag to reorder"
      >
        <DragIcon />
      </button>

      <span style={badgeStyle}>{index + 1}</span>

      <span style={titleStyle}>{task.title}</span>

      <button
        style={deleteStyle}
        onClick={() => onDelete(task.id)}
        aria-label={`Delete task: ${task.title}`}
      >
        <TrashIcon />
      </button>
    </div>
  );
}

function DragIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
      <circle cx="5" cy="4" r="1.5" />
      <circle cx="11" cy="4" r="1.5" />
      <circle cx="5" cy="8" r="1.5" />
      <circle cx="11" cy="8" r="1.5" />
      <circle cx="5" cy="12" r="1.5" />
      <circle cx="11" cy="12" r="1.5" />
    </svg>
  );
}

function TrashIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="3 6 5 6 21 6" />
      <path d="M19 6l-1 14H6L5 6" />
      <path d="M10 11v6M14 11v6" />
      <path d="M9 6V4h6v2" />
    </svg>
  );
}

const handleStyle: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  color: "#94a3b8",
  cursor: "grab",
  background: "none",
  border: "none",
  padding: "4px",
  borderRadius: "6px",
  flexShrink: 0,
  touchAction: "none",
};

const badgeStyle: React.CSSProperties = {
  minWidth: "24px",
  height: "24px",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  background: "#f1f5f9",
  color: "#64748b",
  borderRadius: "6px",
  fontSize: "12px",
  fontWeight: 600,
  flexShrink: 0,
};

const titleStyle: React.CSSProperties = {
  flex: 1,
  fontSize: "15px",
  color: "#1e293b",
  fontWeight: 500,
  wordBreak: "break-word",
};

const deleteStyle: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  background: "none",
  border: "none",
  color: "#cbd5e1",
  cursor: "pointer",
  padding: "4px",
  borderRadius: "6px",
  flexShrink: 0,
};
