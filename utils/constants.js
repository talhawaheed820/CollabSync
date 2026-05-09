export const KANBAN_COLUMNS = [
  { id: "backlog", title: "Backlog", color: "#8888aa" },
  { id: "todo", title: "To Do", color: "#60a5fa" },
  { id: "inprogress", title: "In Progress", color: "#f59e0b" },
  { id: "review", title: "Review", color: "#a78bfa" },
  { id: "done", title: "Done", color: "#22c55e" },
];

export const PRIORITIES = [
  { id: "low", label: "Low", color: "#22c55e", icon: "↓" },
  { id: "medium", label: "Medium", color: "#f59e0b", icon: "→" },
  { id: "high", label: "High", color: "#ef4444", icon: "↑" },
  { id: "urgent", label: "Urgent", color: "#a855f7", icon: "⚡" },
];

export const ROLES = ["Admin", "Member", "Viewer"];

export const PROJECT_COLORS = [
  "#4f6ef7","#22c55e","#f59e0b","#ef4444","#a78bfa","#06b6d4","#ec4899","#84cc16",
];

export const ACTIVITY_ICONS = {
  task_created: "✅",
  task_updated: "✏️",
  task_moved: "↗️",
  task_deleted: "🗑️",
  workspace_created: "🚀",
  workspace_updated: "⚙️",
  project_created: "📁",
  member_joined: "👋",
};
