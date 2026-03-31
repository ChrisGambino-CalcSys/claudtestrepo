import {
  DndContext,
  closestCenter,
  PointerSensor,
  KeyboardSensor,
  useSensor,
  useSensors,
  DragOverlay,
} from "@dnd-kit/core";
import type { DragEndEvent, DragStartEvent } from "@dnd-kit/core";
import {
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { useState } from "react";
import type { Task } from "../types";
import { SortableItem } from "./SortableItem";

interface Props {
  tasks: Task[];
  onDelete: (id: string) => void;
  onReorder: (activeId: string, overId: string) => void;
}

export function TaskList({ tasks, onDelete, onReorder }: Props) {
  const [activeId, setActiveId] = useState<string | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  function handleDragStart(event: DragStartEvent) {
    setActiveId(String(event.active.id));
  }

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    if (over && active.id !== over.id) {
      onReorder(String(active.id), String(over.id));
    }
    setActiveId(null);
  }

  const activeTask = tasks.find((t) => t.id === activeId);

  if (tasks.length === 0) {
    return (
      <div style={emptyStyle}>
        <span style={{ fontSize: "36px" }}>📋</span>
        <p style={{ margin: "8px 0 0", color: "#94a3b8", fontSize: "15px" }}>
          No tasks yet. Add one above!
        </p>
      </div>
    );
  }

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
    >
      <SortableContext items={tasks.map((t) => t.id)} strategy={verticalListSortingStrategy}>
        {tasks.map((task, index) => (
          <SortableItem
            key={task.id}
            task={task}
            index={index}
            onDelete={onDelete}
          />
        ))}
      </SortableContext>

      <DragOverlay>
        {activeTask && (
          <SortableItem
            task={activeTask}
            index={tasks.findIndex((t) => t.id === activeId)}
            onDelete={() => {}}
            isDragging
          />
        )}
      </DragOverlay>
    </DndContext>
  );
}

const emptyStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  padding: "48px 24px",
  border: "2px dashed #e2e8f0",
  borderRadius: "12px",
  textAlign: "center",
};
