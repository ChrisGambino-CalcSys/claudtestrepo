import { useState, useEffect } from "react";
import { arrayMove } from "@dnd-kit/sortable";
import type { Task } from "./types";

const STORAGE_KEY = "tasks-v1";

function loadTasks(): Task[] {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]");
  } catch {
    return [];
  }
}

export function useTaskStore() {
  const [tasks, setTasks] = useState<Task[]>(loadTasks);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks]);

  function addTask(title: string) {
    setTasks((prev) => [
      ...prev,
      { id: crypto.randomUUID(), title, createdAt: Date.now() },
    ]);
  }

  function deleteTask(id: string) {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }

  function reorder(activeId: string, overId: string) {
    setTasks((prev) => {
      const from = prev.findIndex((t) => t.id === activeId);
      const to = prev.findIndex((t) => t.id === overId);
      return arrayMove(prev, from, to);
    });
  }

  return { tasks, addTask, deleteTask, reorder };
}
