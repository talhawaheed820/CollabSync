import { useState } from "react";
import { motion } from "framer-motion";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { useAuth } from "@/lib/authContext";
import { useWorkspace } from "@/lib/workspaceContext";
import toast from "react-hot-toast";

function Section({ title, subtitle, delay = 0, children }) {
  return (
    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay }}
      className="rounded-2xl p-6"
      style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}>
      <h2 className="font-semibold mb-0.5">{title}</h2>
      {subtitle && <p className="text-sm mb-5" style={{ color: "#8888aa" }}>{subtitle}</p>}
      {!subtitle && <div className="mb-5" />}
      {children}
    </motion.div>
  );
}

export default function SettingsPage() {
  const { user }        = useAuth();
  const { activeWorkspace, renameWorkspace, joinWorkspace } = useWorkspace();

  const [wsName,    setWsName]    = useState(activeWorkspace?.name || "");
  const [invCode,   setInvCode]   = useState("");
  const [savingWs,  setSavingWs]  = useState(false);
  const [joiningWs, setJoiningWs] = useState(false);

  const handleRename = async (e) => {
    e.preventDefault();
    if (!wsName.trim() || !activeWorkspace) return;
    setSavingWs(true);
    try { renameWorkspace(activeWorkspace.id, wsName.trim()); toast.success("Workspace renamed!"); }
    catch { toast.error("Failed to rename workspace"); }
    finally { setSavingWs(false); }
  };

  const handleJoin = async (e) => {
    e.preventDefault();
    if (!invCode.trim()) return;
    setJoiningWs(true);
    try {
      joinWorkspace(invCode.trim().toUpperCase());
      toast.success("Joined workspace!");
      setInvCode("");
    } catch (err) { toast.error(err.message || "Invalid invite code"); }
    finally { setJoiningWs(false); }
  };

  const copyCode = () => {
    navigator.clipboard.writeText(activeWorkspace?.inviteCode || "");
    toast.success("Invite code copied!");
  };

  return (
    <div className="max-w-2xl mx-auto space-y-5">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="mb-2">
        <h1 className="text-xl font-bold mb-1">Settings</h1>
        <p className="text-sm" style={{ color: "#8888aa" }}>Manage your profile, workspace, and team</p>
      </motion.div>

      {/* Profile */}
      <Section title="Profile" subtitle="Your account information" delay={0.05}>
        <div className="flex items-center gap-4">
          <img src={`https://api.dicebear.com/8.x/avataaars/svg?seed=${user?.displayName || user?.email}`}
            className="w-14 h-14 rounded-2xl" alt="avatar" />
          <div>
            <p className="font-semibold">{user?.displayName || "User"}</p>
            <p className="text-sm" style={{ color: "#8888aa" }}>{user?.email}</p>
            <span className="text-xs px-2 py-0.5 rounded-full mt-1 inline-block"
              style={{ background: "rgba(79,110,247,0.15)", color: "#7b96fa" }}>Admin</span>
          </div>
        </div>
      </Section>

      {/* Workspace */}
      {activeWorkspace && (
        <Section title="Workspace" subtitle="Rename and manage your current workspace" delay={0.1}>
          <form onSubmit={handleRename} className="flex gap-3 mb-5">
            <input value={wsName} onChange={e => setWsName(e.target.value)}
              className="input-base text-sm flex-1" placeholder="Workspace name" />
            <button type="submit" disabled={savingWs} className="btn-primary text-sm px-4 py-2 flex-shrink-0">
              {savingWs ? "…" : "Rename"}
            </button>
          </form>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: "#55556a" }}>Invite Code</label>
            <div className="flex items-center gap-3">
              <div className="flex-1 px-4 py-2.5 rounded-xl font-mono text-base font-bold tracking-[0.25em] text-center"
                style={{ background: "rgba(79,110,247,0.08)", border: "1.5px solid rgba(79,110,247,0.25)", color: "#7b96fa" }}>
                {activeWorkspace.inviteCode || "——"}
              </div>
              <button onClick={copyCode} className="btn-secondary text-sm px-4 py-2.5 flex-shrink-0">Copy</button>
            </div>
            <p className="text-xs mt-2" style={{ color: "#55556a" }}>Share this code so teammates can join your workspace</p>
          </div>
        </Section>
      )}

      {/* Join workspace */}
      <Section title="Join a Workspace" subtitle="Enter an invite code to join another workspace" delay={0.15}>
        <form onSubmit={handleJoin} className="flex gap-3">
          <input value={invCode} onChange={e => setInvCode(e.target.value.toUpperCase())}
            placeholder="Paste invite code…" className="input-base text-sm flex-1 font-mono tracking-widest" maxLength={8} />
          <button type="submit" disabled={joiningWs} className="btn-primary text-sm px-4 py-2 flex-shrink-0">
            {joiningWs ? "Joining…" : "Join"}
          </button>
        </form>
      </Section>

      {/* Members */}
      {activeWorkspace?.members?.length > 0 && (
        <Section title={`Members (${activeWorkspace.members.length})`} subtitle="Everyone in this workspace" delay={0.2}>
          <div className="space-y-2.5">
            {activeWorkspace.members.map(m => (
              <div key={m.uid} className="flex items-center gap-3 p-2.5 rounded-xl"
                style={{ background: "rgba(255,255,255,0.03)" }}>
                <img src={`https://api.dicebear.com/8.x/avataaars/svg?seed=${m.name}`}
                  className="w-9 h-9 rounded-xl flex-shrink-0" alt="" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{m.name || "User"}</p>
                  <p className="text-xs truncate" style={{ color: "#8888aa" }}>{m.email}</p>
                </div>
                <span className="text-xs px-2.5 py-1 rounded-full font-medium"
                  style={{
                    background: m.role === "Admin" ? "rgba(79,110,247,0.15)" : "rgba(255,255,255,0.06)",
                    color:      m.role === "Admin" ? "#7b96fa" : "#8888aa",
                  }}>{m.role}</span>
              </div>
            ))}
          </div>
        </Section>
      )}
    </div>
  );
}

SettingsPage.getLayout = (page) => <DashboardLayout>{page}</DashboardLayout>;
