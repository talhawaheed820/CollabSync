import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "@/lib/authContext";
import { useWorkspace } from "@/lib/workspaceContext";
import InviteMembers from "@/components/workspace/InviteMembers";
import toast from "react-hot-toast";

const NAV = [
  { href: "/dashboard", icon: "⊞", label: "Dashboard" },
  { href: "/dashboard/projects", icon: "📁", label: "Projects" },
  { href: "/dashboard/analytics", icon: "📊", label: "Analytics" },
  { href: "/dashboard/activity", icon: "🔔", label: "Activity" },
  { href: "/dashboard/settings", icon: "⚙️", label: "Settings" },
];

function SidebarInner({ onClose }) {
  const { user, logout } = useAuth();
  const { workspaces, activeWorkspace, setActiveWorkspace, createWorkspace } = useWorkspace();
  const router = useRouter();
  const [showNewWs, setShowNewWs] = useState(false);
  const [showInvite, setShowInvite] = useState(false);
  const [newWsName, setNewWsName] = useState("");
  const [creating, setCreating] = useState(false);

  const handleCreateWs = async (e) => {
    e.preventDefault();
    if (!newWsName.trim()) return;
    setCreating(true);
    try {
      await createWorkspace(newWsName.trim());
      setNewWsName(""); setShowNewWs(false);
      toast.success("Workspace created!");
    } catch { toast.error("Failed"); }
    finally { setCreating(false); }
  };

  return (
    <div className="flex flex-col h-full overflow-y-auto">
      {/* Logo */}
      <div className="flex items-center gap-3 px-4 py-4 flex-shrink-0">
        <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-sm font-bold flex-shrink-0">CS</div>
        <span className="font-bold text-base tracking-tight">CollabSync</span>
        {onClose && (
          <button onClick={onClose} className="ml-auto p-1 rounded-md hover:bg-white/10 lg:hidden" style={{ color: "#8888aa" }}>✕</button>
        )}
      </div>

      {/* Workspace Switcher */}
      <div className="px-3 mb-3">
        <div className="text-xs font-semibold uppercase tracking-wider mb-2 px-1" style={{ color: "#55556a" }}>Workspaces</div>
        {workspaces.map(ws => (
          <button key={ws.id} onClick={() => setActiveWorkspace(ws)}
            className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition-all mb-1 sidebar-link ${activeWorkspace?.id === ws.id ? "active" : ""}`}>
            <div className="w-6 h-6 rounded-md flex items-center justify-center text-xs font-bold flex-shrink-0"
              style={{ background: "linear-gradient(135deg,#4f6ef7,#7c3aed)" }}>
              {ws.name?.[0]?.toUpperCase()}
            </div>
            <span className="truncate flex-1">{ws.name}</span>
            {activeWorkspace?.id === ws.id && <span className="text-xs" style={{ color: "#4f6ef7" }}>●</span>}
          </button>
        ))}
        {showNewWs ? (
          <form onSubmit={handleCreateWs} className="mt-1">
            <input value={newWsName} onChange={e => setNewWsName(e.target.value)} placeholder="Workspace name"
              className="input-base text-xs py-1.5 mb-1.5" autoFocus />
            <div className="flex gap-1.5">
              <button type="submit" disabled={creating} className="flex-1 text-xs py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 transition-colors">{creating ? "..." : "Create"}</button>
              <button type="button" onClick={() => setShowNewWs(false)} className="flex-1 text-xs py-1.5 rounded-lg btn-secondary">Cancel</button>
            </div>
          </form>
        ) : (
          <button onClick={() => setShowNewWs(true)}
            className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs transition-all mt-1"
            style={{ color: "#55556a", border: "1px dashed rgba(255,255,255,0.08)" }}>
            + New workspace
          </button>
        )}
      </div>

      {/* Invite button */}
      {activeWorkspace && (
        <div className="px-3 mb-3">
          <button onClick={() => setShowInvite(true)}
            className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs transition-all"
            style={{ background: "rgba(79,110,247,0.08)", border: "1px solid rgba(79,110,247,0.2)", color: "#7b96fa" }}>
            👥 Invite members
          </button>
        </div>
      )}

      {/* Navigation */}
      <div className="px-3 mb-4">
        <div className="text-xs font-semibold uppercase tracking-wider mb-2 px-1" style={{ color: "#55556a" }}>Navigation</div>
        {NAV.map(item => (
          <Link key={item.href} href={item.href}
            className={`sidebar-link mb-1 ${router.pathname === item.href || (item.href !== "/dashboard" && router.pathname.startsWith(item.href)) ? "active" : ""}`}
            onClick={onClose}>
            <span className="text-base">{item.icon}</span>
            <span>{item.label}</span>
          </Link>
        ))}
      </div>

      {/* Spacer */}
      <div className="flex-1" />

      {/* Live indicator */}
      <div className="px-4 pb-3">
        <div className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs" style={{ background: "rgba(34,197,94,0.08)", border: "1px solid rgba(34,197,94,0.15)" }}>
          <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
          <span style={{ color: "#22c55e" }}>Real-time sync active</span>
        </div>
      </div>

      {/* User Profile */}
      <div className="px-3 pb-4 border-t pt-3" style={{ borderColor: "rgba(255,255,255,0.06)" }}>
        <button onClick={() => { logout(); router.push("/"); toast.success("Signed out"); }}
          className="w-full flex items-center gap-3 px-3 py-2 rounded-xl glass glass-hover">
          <img src={`https://api.dicebear.com/8.x/avataaars/svg?seed=${user?.displayName || user?.email}`}
            className="w-8 h-8 rounded-full bg-gray-700 flex-shrink-0" alt="avatar" />
          <div className="flex-1 min-w-0 text-left">
            <div className="text-sm font-medium truncate">{user?.displayName || "User"}</div>
            <div className="text-xs truncate" style={{ color: "#55556a" }}>{user?.email}</div>
          </div>
          <span className="text-xs" style={{ color: "#55556a" }}>↩</span>
        </button>
      </div>

      <InviteMembers open={showInvite} onClose={() => setShowInvite(false)} />
    </div>
  );
}

export default function Sidebar({ open, onClose }) {
  return (
    <>
      {/* Desktop */}
      <aside className="hidden lg:flex flex-col w-64 h-screen sticky top-0 flex-shrink-0"
        style={{ background: "#0d0d14", borderRight: "1px solid rgba(255,255,255,0.06)" }}>
        <SidebarInner />
      </aside>

      {/* Mobile */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 lg:hidden" style={{ background: "rgba(0,0,0,0.6)" }} onClick={onClose} />
            <motion.aside initial={{ x: -288 }} animate={{ x: 0 }} exit={{ x: -288 }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className="fixed left-0 top-0 h-full w-72 z-50 flex flex-col lg:hidden"
              style={{ background: "#0d0d14", borderRight: "1px solid rgba(255,255,255,0.06)" }}>
              <SidebarInner onClose={onClose} />
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
