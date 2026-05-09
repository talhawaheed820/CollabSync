import { useState, useMemo } from "react";
import {
  DndContext, DragOverlay, closestCorners,
  PointerSensor, TouchSensor, useSensor, useSensors,
} from "@dnd-kit/core";
import { useWorkspace } from "@/lib/workspaceContext";
import KanbanColumn from "./KanbanColumn";
import { TaskCardOverlay } from "./TaskCard";
import TaskModal from "./TaskModal";
import toast from "react-hot-toast";

const COLUMNS = [
  { id: "backlog",    title: "Backlog"      },
  { id: "todo",       title: "To Do"        },
  { id: "inprogress", title: "In Progress"  },
  { id: "review",     title: "Review"       },
  { id: "done",       title: "Done"         },
];

export default function KanbanBoard({ projectId }) {
  const { tasks, updateTask } = useWorkspace();
  const [activeTask,    setActiveTask]    = useState(null);
  const [showModal,     setShowModal]     = useState(false);
  const [selectedTask,  setSelectedTask]  = useState(null);
  const [defaultStatus, setDefaultStatus] = useState("todo");

  const projectTasks = useMemo(
    () => tasks.filter(t => t.projectId === projectId),
    [tasks, projectId]
  );

  const byColumn = useMemo(() => {
    const map = {};
    COLUMNS.forEach(c => { map[c.id] = []; });
    projectTasks.forEach(t => {
      const col = t.status || "todo";
      if (!map[col]) map[col] = [];
      map[col].push(t);
    });
    return map;
  }, [projectTasks]);

  const findColumn = (taskId) => {
    for (const [col, colTasks] of Object.entries(byColumn)) {
      if (colTasks.find(t => t.id === taskId)) return col;
    }
    return null;
  };

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
    useSensor(TouchSensor,   { activationConstraint: { delay: 200, tolerance: 8 } })
  );

  const handleDragStart = ({ active }) => {
    setActiveTask(projectTasks.find(t => t.id === active.id) || null);
  };

  const handleDragEnd = async ({ active, over }) => {
    setActiveTask(null);
    if (!over) return;

    const fromCol = findColumn(active.id);
    const toCol   = COLUMNS.find(c => c.id === over.id)?.id ?? findColumn(over.id);

    if (!fromCol || !toCol || fromCol === toCol) return;

    try {
      // Optimistic: update instantly via context (Firestore listener will confirm)
      await updateTask(active.id, { status: toCol });
      toast.success(`Moved to "${COLUMNS.find(c => c.id === toCol)?.title}"`, { duration: 1800 });
    } catch {
      toast.error("Could not move task");
    }
  };

  const openCreate = (colId) => {
    setSelectedTask(null);
    setDefaultStatus(colId);
    setShowModal(true);
  };

  const openEdit = (task) => {
    setSelectedTask(task);
    setShowModal(true);
  };

  const closeModal = () => { setShowModal(false); setSelectedTask(null); };

  return (
    <div className="h-full">
      <DndContext sensors={sensors} collisionDetection={closestCorners}
        onDragStart={handleDragStart} onDragEnd={handleDragEnd}>

        <div className="flex gap-4 overflow-x-auto pb-4 h-full" style={{ scrollbarWidth: "thin" }}>
          {COLUMNS.map(col => (
            <KanbanColumn
              key={col.id}
              id={col.id}
              title={col.title}
              tasks={byColumn[col.id] || []}
              onAddTask={() => openCreate(col.id)}
              onTaskClick={openEdit}
            />
          ))}
        </div>

        <DragOverlay dropAnimation={{ duration: 200, easing: "ease" }}>
          {activeTask && <TaskCardOverlay task={activeTask} />}
        </DragOverlay>
      </DndContext>

      {showModal && (
        <TaskModal
          task={selectedTask}
          projectId={projectId}
          defaultStatus={defaultStatus}
          onClose={closeModal}
        />
      )}
    </div>
  );
}
