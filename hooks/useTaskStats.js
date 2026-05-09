import { useMemo } from "react";
import { useWorkspace } from "@/lib/workspaceContext";

export function useTaskStats(projectId = null) {
  const { tasks } = useWorkspace();

  return useMemo(() => {
    const filtered = projectId ? tasks.filter(t => t.projectId === projectId) : tasks;
    const now = new Date();

    return {
      total: filtered.length,
      backlog: filtered.filter(t => t.status === "backlog").length,
      todo: filtered.filter(t => t.status === "todo").length,
      inProgress: filtered.filter(t => t.status === "inprogress").length,
      review: filtered.filter(t => t.status === "review").length,
      done: filtered.filter(t => t.status === "done").length,
      overdue: filtered.filter(t => {
        if (!t.dueDate || t.status === "done") return false;
        const d = t.dueDate.toDate ? t.dueDate.toDate() : new Date(t.dueDate);
        return d < now;
      }).length,
      highPriority: filtered.filter(t => t.priority === "high" || t.priority === "urgent").length,
      completionRate: filtered.length > 0
        ? Math.round((filtered.filter(t => t.status === "done").length / filtered.length) * 100)
        : 0,
    };
  }, [tasks, projectId]);
}
