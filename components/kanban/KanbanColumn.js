import { useDroppable } from "@dnd-kit/core";
import { SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable";
import TaskCard from "./TaskCard";

const COL_STYLE = {
  backlog:    { color: "#8888aa", dot: "#8888aa", bg: "rgba(136,136,170,0.1)" },
  todo:       { color: "#60a5fa", dot: "#60a5fa", bg: "rgba(96,165,250,0.1)"  },
  inprogress: { color: "#f59e0b", dot: "#f59e0b", bg: "rgba(245,158,11,0.1)" },
  review:     { color: "#a78bfa", dot: "#a78bfa", bg: "rgba(167,139,250,0.1)"},
  done:       { color: "#22c55e", dot: "#22c55e", bg: "rgba(34,197,94,0.1)"  },
};

export default function KanbanColumn({ id, title, tasks, onAddTask, onTaskClick }) {
  const { setNodeRef, isOver } = useDroppable({ id });
  const s = COL_STYLE[id] || COL_STYLE.backlog;

  return (
    <div className="flex-shrink-0 w-[272px] flex flex-col rounded-2xl transition-all duration-200"
      style={{
        background: isOver ? "rgba(79,110,247,0.06)" : "rgba(255,255,255,0.025)",
        border: isOver ? "1.5px solid rgba(79,110,247,0.25)" : "1px solid rgba(255,255,255,0.07)",
        minHeight: 200,
      }}>

      {/* Column header */}
      <div className="flex items-center justify-between px-4 pt-3.5 pb-3">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full" style={{ background: s.dot }}></span>
          <span className="text-sm font-semibold">{title}</span>
          <span className="text-xs px-1.5 py-0.5 rounded-md font-semibold"
            style={{ background: s.bg, color: s.color }}>{tasks.length}</span>
        </div>
        <button onClick={onAddTask}
          className="w-6 h-6 rounded-md flex items-center justify-center text-lg transition-all hover:bg-white/10 leading-none pb-0.5"
          style={{ color: "#8888aa" }}>+</button>
      </div>

      {/* Tasks */}
      <div ref={setNodeRef} className="flex-1 px-3 pb-3 overflow-y-auto" style={{ minHeight: 80 }}>
        <SortableContext items={tasks.map(t => t.id)} strategy={verticalListSortingStrategy}>
          {tasks.map(task => (
            <TaskCard key={task.id} task={task} onClick={() => onTaskClick(task)} />
          ))}
        </SortableContext>

        {tasks.length === 0 && (
          <div className="flex flex-col items-center justify-center py-8 rounded-xl transition-colors"
            style={{ border: "1px dashed rgba(255,255,255,0.07)" }}
            onClick={onAddTask}>
            <p className="text-xs cursor-pointer hover:text-white transition-colors" style={{ color: "#55556a" }}>
              + Add task
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
