export function formatDate(ts) {
  if (!ts) return null;
  const d = ts.toDate ? ts.toDate() : new Date(ts);
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

export function formatRelativeTime(ts) {
  if (!ts) return "just now";
  const d = ts.toDate ? ts.toDate() : new Date(ts);
  const diff = Date.now() - d.getTime();
  if (diff < 60000) return "just now";
  if (diff < 3600000) return `${Math.floor(diff / 60000)}m ago`;
  if (diff < 86400000) return `${Math.floor(diff / 3600000)}h ago`;
  if (diff < 604800000) return `${Math.floor(diff / 86400000)}d ago`;
  return formatDate(ts);
}

export function isPastDue(ts) {
  if (!ts) return false;
  const d = ts.toDate ? ts.toDate() : new Date(ts);
  return d < new Date();
}

export function truncate(str, len = 60) {
  if (!str || str.length <= len) return str;
  return str.slice(0, len) + "...";
}

export function getAvatarUrl(name) {
  return `https://api.dicebear.com/8.x/avataaars/svg?seed=${encodeURIComponent(name || "user")}`;
}

export function generateInviteCode() {
  return Math.random().toString(36).substring(2, 10).toUpperCase();
}

export function getInitials(name = "") {
  return name.split(" ").map(n => n[0]).join("").toUpperCase().slice(0, 2);
}

export const PRIORITY_COLORS = {
  low: { color: "#22c55e", bg: "rgba(34,197,94,0.1)" },
  medium: { color: "#f59e0b", bg: "rgba(245,158,11,0.1)" },
  high: { color: "#ef4444", bg: "rgba(239,68,68,0.1)" },
  urgent: { color: "#a855f7", bg: "rgba(168,85,247,0.1)" },
};

export const STATUS_COLORS = {
  backlog: { color: "#8888aa", bg: "rgba(136,136,170,0.1)" },
  todo: { color: "#60a5fa", bg: "rgba(96,165,250,0.1)" },
  inprogress: { color: "#f59e0b", bg: "rgba(245,158,11,0.1)" },
  review: { color: "#a78bfa", bg: "rgba(167,139,250,0.1)" },
  done: { color: "#22c55e", bg: "rgba(34,197,94,0.1)" },
};
