import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useWorkspace } from "@/lib/workspaceContext";
import toast from "react-hot-toast";

const COLUMNS   = [
  { id: "backlog",    label: "Backlog"      },
  { id: "todo",       label: "To Do"        },
  { id: "inprogress", label: "In Progress"  },
  { id: "review",     label: "Review"       },
  { id: "done",       label: "Done"         },
];
const PRIORITIES = ["low", "medium", "high", "urgent"];

function toInputDate(ts) {
  if (!ts) return "";
  const d = ts.toDate ? ts.toDate() : new Date(ts);
  return d.toISOString().split("T")[0];
}

export default function TaskModal({ task, projectId, defaultStatus, onClose }) {
  const { createTask, updateTask, deleteTask } = useWorkspace();
  const isEdit = !!task;

  const [title,        setTitle]        = useState(task?.title        || "");
  const [description,  setDescription]  = useState(task?.description  || "");
  const [priority,     setPriority]     = useState(task?.priority     || "medium");
  const [status,       setStatus]       = useState(task?.status       || defaultStatus || "todo");
  const [assigneeName, setAssigneeName] = useState(task?.assigneeName || "");
  const [dueDate,      setDueDate]      = useState(toInputDate(task?.dueDate));
  const [saving,       setSaving]       = useState(false);
  const [deleting,     setDeleting]     = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim()) { toast.error("Title is required"); return; }
    setSaving(true);
    try {
      const data = { title: title.trim(), description, priority, status, assigneeName, dueDate: dueDate || null };
      if (isEdit) await updateTask(task.id, data);
      else        await createTask(projectId, data);
      toast.success(isEdit ? "Task updated!" : "Task created!");
      onClose();
    } catch (err) { toast.error("Something went wrong"); console.error(err); }
    finally { setSaving(false); }
  };

  const handleDelete = async () => {
    if (!confirm(`Delete "${task.title}"?`)) return;
    setDeleting(true);
    try { await deleteTask(task.id, task.title); toast.success("Task deleted"); onClose(); }
    catch { toast.error("Failed to delete"); }
    finally { setDeleting(false); }
  };

  const PRIORITY_COLORS = {
    low: "#22c55e", medium: "#f59e0b", high: "#ef4444", urgent: "#a855f7"
  };

  return (
    <AnimatePresence>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4"
        style={{ background: "rgba(0,0,0,0.78)", backdropFilter: "blur(6px)" }}
        onClick={e => e.target === e.currentTarget && onClose()}>

        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.94, y: 18 }}
          transition={{ type: "spring", damping: 26, stiffness: 320 }}
          className="w-full max-w-lg rounded-2xl overflow-hidden"
          style={{ background: "#111118", border: "1px solid rgba(255,255,255,0.11)", boxShadow: "0 32px 80px rgba(0,0,0,0.7)" }}>

          {/* Header */}
          <div className="flex items-center justify-between px-5 py-4 border-b" style={{ borderColor: "rgba(255,255,255,0.08)" }}>
            <h2 className="font-semibold">{isEdit ? "Edit Task" : "New Task"}</h2>
            <button onClick={onClose}
              className="w-7 h-7 flex items-center justify-center rounded-lg hover:bg-white/10 transition-colors text-gray-400 text-lg leading-none">×</button>
          </div>

          <form onSubmit={handleSubmit} className="p-5 space-y-4">
            {/* Title */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider mb-1.5" style={{ color: "#55556a" }}>Title *</label>
              <input value={title} onChange={e => setTitle(e.target.value)}
                placeholder="What needs to be done?" className="input-base text-sm" autoFocus />
            </div>

            {/* Description */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider mb-1.5" style={{ color: "#55556a" }}>Description</label>
              <textarea value={description} onChange={e => setDescription(e.target.value)}
                placeholder="Add more details..." rows={3} className="input-base text-sm resize-none" />
            </div>

            {/* Priority + Status */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider mb-1.5" style={{ color: "#55556a" }}>Priority</label>
                <div className="flex gap-1.5 flex-wrap">
                  {PRIORITIES.map(p => (
                    <button key={p} type="button" onClick={() => setPriority(p)}
                      className="px-2.5 py-1 rounded-lg text-xs font-medium transition-all"
                      style={{
                        background: priority === p ? `${PRIORITY_COLORS[p]}25` : "rgba(255,255,255,0.04)",
                        border: priority === p ? `1px solid ${PRIORITY_COLORS[p]}60` : "1px solid rgba(255,255,255,0.08)",
                        color: priority === p ? PRIORITY_COLORS[p] : "#8888aa",
                      }}>
                      {p.charAt(0).toUpperCase() + p.slice(1)}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider mb-1.5" style={{ color: "#55556a" }}>Status</label>
                <select value={status} onChange={e => setStatus(e.target.value)} className="input-base text-sm">
                  {COLUMNS.map(c => <option key={c.id} value={c.id}>{c.label}</option>)}
                </select>
              </div>
            </div>

            {/* Assignee + Due Date */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider mb-1.5" style={{ color: "#55556a" }}>Assignee</label>
                <input value={assigneeName} onChange={e => setAssigneeName(e.target.value)}
                  placeholder="Person's name" className="input-base text-sm" />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider mb-1.5" style={{ color: "#55556a" }}>Due Date</label>
                <input type="date" value={dueDate} onChange={e => setDueDate(e.target.value)} className="input-base text-sm" />
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center justify-between pt-2 border-t" style={{ borderColor: "rgba(255,255,255,0.06)" }}>
              {isEdit ? (
                <button type="button" onClick={handleDelete} disabled={deleting}
                  className="text-sm px-3 py-2 rounded-lg transition-colors hover:bg-red-500/10 font-medium"
                  style={{ color: "#ef4444" }}>
                  {deleting ? "Deleting…" : "🗑 Delete"}
                </button>
              ) : <span />}

              <div className="flex gap-2.5">
                <button type="button" onClick={onClose} className="btn-secondary text-sm px-4 py-2">Cancel</button>
                <button type="submit" disabled={saving}
                  className="btn-primary text-sm px-5 py-2 flex items-center gap-2">
                  {saving && <div className="w-3 h-3 border border-white/30 border-t-white rounded-full animate-spin" />}
                  {saving ? "Saving…" : isEdit ? "Save Changes" : "Create Task"}
                </button>
              </div>
            </div>
          </form>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
