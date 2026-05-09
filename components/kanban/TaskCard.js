import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

const PRIORITY = {
  low:    { color: "#22c55e", bg: "rgba(34,197,94,0.12)",    label: "Low",    icon: "↓" },
  medium: { color: "#f59e0b", bg: "rgba(245,158,11,0.12)",   label: "Medium", icon: "→" },
  high:   { color: "#ef4444", bg: "rgba(239,68,68,0.12)",    label: "High",   icon: "↑" },
  urgent: { color: "#a855f7", bg: "rgba(168,85,247,0.12)",   label: "Urgent", icon: "⚡" },
};

function fmt(ts) {
  if (!ts) return null;
  const d = ts.toDate ? ts.toDate() : new Date(ts);
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}
function past(ts) {
  if (!ts) return false;
  const d = ts.toDate ? ts.toDate() : new Date(ts);
  return d < new Date();
}

export default function TaskCard({ task, onClick }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } =
    useSortable({ id: task.id });

  const transformStr = CSS.Transform.toString(transform);

  const style = {
    transform:  transformStr,
    transition,
    opacity:    isDragging ? 0.45 : 1,
    zIndex:     isDragging ? 999 : "auto",
    background: "rgba(255,255,255,0.04)",
    border:     "1px solid var(--border)",
    boxShadow:  isDragging ? "0 20px 50px rgba(0,0,0,0.6)" : "none",
  };

  const p = PRIORITY[task.priority] || PRIORITY.medium;
  const overdue = past(task.dueDate) && task.status !== "done";

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      onClick={onClick}
      className="group rounded-xl p-3.5 mb-2.5 cursor-grab active:cursor-grabbing select-none transition-all duration-150"
      onMouseEnter={(e) => {
        e.currentTarget.style.background   = "rgba(255,255,255,0.07)";
        e.currentTarget.style.borderColor  = "var(--border-hover)";
        e.currentTarget.style.transform    = (transformStr || "") + " translateY(-1px)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.background   = "rgba(255,255,255,0.04)";
        e.currentTarget.style.borderColor  = "var(--border)";
        e.currentTarget.style.transform    = transformStr || "";
      }}
    >
      {/* Top row */}
      <div className="flex items-center justify-between mb-2.5">
        <span className="inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full"
          style={{ background: p.bg, color: p.color }}>
          {p.icon} {p.label}
        </span>
        {task.dueDate && (
          <span className="text-xs px-1.5 py-0.5 rounded-md"
            style={{
              background: overdue ? "rgba(239,68,68,0.12)" : "rgba(255,255,255,0.06)",
              color:      overdue ? "#ef4444"               : "#8888aa",
            }}>
            {overdue ? "⚠ " : ""}{fmt(task.dueDate)}
          </span>
        )}
      </div>

      {/* Title */}
      <p className="text-sm font-medium leading-snug mb-1.5" style={{ color: "#f0f0f8" }}>
        {task.title}
      </p>

      {/* Description */}
      {task.description && (
        <p className="text-xs leading-relaxed mb-2.5 line-clamp-2" style={{ color: "#8888aa" }}>
          {task.description}
        </p>
      )}

      {/* Footer */}
      <div className="flex items-center justify-between mt-2">
        {task.assigneeName ? (
          <div className="flex items-center gap-1.5">
            <img
              src={`https://api.dicebear.com/8.x/avataaars/svg?seed=${task.assigneeName}`}
              className="w-5 h-5 rounded-full flex-shrink-0"
              alt={task.assigneeName}
            />
            <span className="text-xs truncate max-w-[80px]" style={{ color: "#8888aa" }}>
              {task.assigneeName}
            </span>
          </div>
        ) : <span />}
        {task.description && (
          <span className="text-xs" style={{ color: "#55556a" }}>💬</span>
        )}
      </div>
    </div>
  );
}

export function TaskCardOverlay({ task }) {
  const p = PRIORITY[task.priority] || PRIORITY.medium;
  return (
    <div className="rounded-xl p-3.5 w-[270px] rotate-2 shadow-2xl pointer-events-none"
      style={{ background: "rgba(255,255,255,0.09)", border: "1px solid rgba(255,255,255,0.18)" }}>
      <span className="inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full mb-2 block w-fit"
        style={{ background: p.bg, color: p.color }}>
        {p.icon} {p.label}
      </span>
      <p className="text-sm font-medium">{task.title}</p>
    </div>
  );
}
