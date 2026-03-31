# ADR-001: Frontend Task Manager with Drag-and-Drop Ordering

**Status:** Proposed
**Date:** 2026-03-30
**Deciders:** You

---

## Context

Need a browser-based app to create tasks and manually reorder them via drag-and-drop. The list order is intentional (priority, workflow sequence, etc.) and must persist across sessions. Core questions: what framework, what DnD library, and how to persist order?

---

## Decision

Build a single-page frontend app (no backend required) using **React + @dnd-kit + localStorage**.

---

## Options Considered

### Option A: React + @dnd-kit + localStorage ✅ Recommended

| Dimension | Assessment |
|-----------|------------|
| Complexity | Low |
| Bundle size | ~11kb for dnd-kit core |
| Accessibility | High — keyboard + screen reader support built-in |
| Persistence | localStorage (zero infra) |
| Team familiarity | High (React is ubiquitous) |

**Pros:**
- `@dnd-kit` is the modern standard — accessibility-first, no DOM mutation hacks
- No backend needed; localStorage handles persistence trivially for a single user
- React state model maps cleanly to ordered list (`useState<Task[]>`)
- Touch support included

**Cons:**
- localStorage is per-browser, per-device — no sync across devices
- Not suitable if multi-user or collaboration is needed later

---

### Option B: Vanilla JS + SortableJS

| Dimension | Assessment |
|-----------|------------|
| Complexity | Medium |
| Bundle size | ~30kb |
| Accessibility | Low — no built-in ARIA support |
| Persistence | localStorage |

**Pros:** No build step, works anywhere
**Cons:** Imperative DOM manipulation, harder to maintain, poor accessibility

---

### Option C: React + react-beautiful-dnd (deprecated)

| Dimension | Assessment |
|-----------|------------|
| Complexity | Low |
| Accessibility | Medium |
| Maintenance | Dead — unmaintained since 2022 |

**Cons:** Abandoned library, React 18 StrictMode issues — avoid.

---

## Data Model

```ts
interface Task {
  id: string;       // crypto.randomUUID()
  title: string;
  createdAt: number;
}

// State: Task[] where array index = display order
// Persisted as JSON in localStorage["tasks"]
```

**Reorder logic** — on drop, use `arrayMove` from `@dnd-kit/sortable`:

```ts
const handleDragEnd = (event: DragEndEvent) => {
  const { active, over } = event;
  if (active.id !== over?.id) {
    setTasks(items => arrayMove(items,
      items.findIndex(t => t.id === active.id),
      items.findIndex(t => t.id === over.id)
    ));
  }
};
```

---

## Component Architecture

```
App
├── TaskInput          # controlled input + "Add" button
├── SortableList       # DndContext + SortableContext wrapper
│   └── SortableItem[] # useSortable hook per task
│       ├── DragHandle # grab icon
│       └── TaskRow    # title + delete button
└── EmptyState         # shown when list is empty
```

---

## Persistence Strategy

```ts
// Load on mount
const [tasks, setTasks] = useState<Task[]>(() =>
  JSON.parse(localStorage.getItem("tasks") ?? "[]")
);

// Sync on every change
useEffect(() => {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}, [tasks]);
```

No debounce needed — localStorage writes are synchronous and fast enough for task lists.

---

## Trade-off Analysis

| Concern | Decision |
|---------|----------|
| No backend | localStorage is sufficient for single-user; add a backend later if sync is needed |
| Order representation | Array index (not a `position` field) — simpler, no gap management |
| IDs | `crypto.randomUUID()` — collision-free, no library needed |
| Styling | CSS Modules or Tailwind — either works; pick what you already use |

---

## Consequences

**Easier:**
- Zero infra to set up or maintain
- Adding task metadata (due date, labels) is just extending the `Task` interface
- Keyboard reordering works out of the box with dnd-kit

**Harder:**
- Multi-device sync requires adding a backend + auth later
- Multi-user collaboration would require a full rewrite of the persistence layer

**Will need revisiting if:**
- You want tasks to sync across devices → add a REST/WebSocket backend
- You want undo/redo → add a history stack with `useReducer`
- You want subtasks → tree structure instead of flat array

---

## Action Items

1. [ ] `npm create vite@latest tasks-app -- --template react-ts`
2. [ ] `npm install @dnd-kit/core @dnd-kit/sortable @dnd-kit/utilities`
3. [ ] Implement `Task` interface and localStorage hook
4. [ ] Build `SortableList` + `SortableItem` with `useSortable`
5. [ ] Wire up `DndContext` with `handleDragEnd` using `arrayMove`
6. [ ] Add task creation form with validation (non-empty title)
7. [ ] Add delete per task
8. [ ] Style drag overlay (ghost element while dragging)
