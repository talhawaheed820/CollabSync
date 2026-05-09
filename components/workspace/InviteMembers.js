import { useState } from "react";
import { useWorkspace } from "@/lib/workspaceContext";
import Modal from "@/components/ui/Modal";
import toast from "react-hot-toast";

export default function InviteMembers({ open, onClose }) {
  const { activeWorkspace } = useWorkspace();
  const [copied, setCopied] = useState(false);

  const copyCode = () => {
    navigator.clipboard.writeText(activeWorkspace?.inviteCode || "");
    setCopied(true);
    toast.success("Invite code copied to clipboard!");
    setTimeout(() => setCopied(false), 2000);
  };

  const copyLink = () => {
    const link = `${window.location.origin}/auth/signup?invite=${activeWorkspace?.inviteCode}`;
    navigator.clipboard.writeText(link);
    toast.success("Invite link copied!");
  };

  return (
    <Modal open={open} onClose={onClose} title="Invite Team Members">
      <div className="p-5 space-y-5">
        <div>
          <p className="text-sm mb-3" style={{ color: "#8888aa" }}>
            Share this invite code with your team members so they can join <strong style={{ color: "#f0f0f8" }}>{activeWorkspace?.name}</strong>.
          </p>
          <div className="flex items-center gap-3">
            <div className="flex-1 px-4 py-3 rounded-xl font-mono text-lg font-bold tracking-[0.3em] text-center"
              style={{ background: "rgba(79,110,247,0.1)", border: "2px solid rgba(79,110,247,0.3)", color: "#7b96fa" }}>
              {activeWorkspace?.inviteCode || "------"}
            </div>
            <button onClick={copyCode} className="btn-primary px-4 py-3 text-sm whitespace-nowrap">
              {copied ? "✓ Copied!" : "Copy Code"}
            </button>
          </div>
        </div>

        <div className="border-t pt-4" style={{ borderColor: "rgba(255,255,255,0.06)" }}>
          <p className="text-sm font-medium mb-2">Or share a link</p>
          <button onClick={copyLink} className="w-full btn-secondary text-sm py-2.5">
            📎 Copy Invite Link
          </button>
        </div>

        <div className="rounded-xl p-4" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)" }}>
          <p className="text-xs font-semibold mb-2" style={{ color: "#8888aa" }}>HOW IT WORKS</p>
          <ol className="space-y-1.5">
            {["Share the code or link with your teammate", "They sign up or log in to CollabSync", "They enter the code in Settings → Join Workspace", "They instantly get access to your workspace"].map((s, i) => (
              <li key={i} className="flex items-start gap-2 text-xs" style={{ color: "#8888aa" }}>
                <span className="w-4 h-4 rounded-full flex items-center justify-center text-xs flex-shrink-0 mt-0.5"
                  style={{ background: "rgba(79,110,247,0.2)", color: "#7b96fa" }}>{i + 1}</span>
                {s}
              </li>
            ))}
          </ol>
        </div>

        <button onClick={onClose} className="w-full btn-secondary text-sm py-2.5">Done</button>
      </div>
    </Modal>
  );
}
