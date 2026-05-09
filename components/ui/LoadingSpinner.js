export default function LoadingSpinner({ size = "md", text }) {
  const sizes = { sm: "w-4 h-4 border-2", md: "w-8 h-8 border-2", lg: "w-12 h-12 border-3" };
  return (
    <div className="flex flex-col items-center justify-center gap-3">
      <div className={`${sizes[size]} border-blue-600/30 border-t-blue-600 rounded-full animate-spin`} />
      {text && <p className="text-sm" style={{ color: "#8888aa" }}>{text}</p>}
    </div>
  );
}

export function PageLoader() {
  return (
    <div className="min-h-screen flex items-center justify-center" style={{ background: "#0a0a0f" }}>
      <div className="flex flex-col items-center gap-5">
        <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center font-bold text-lg" style={{ animation: "pulse 2s ease-in-out infinite" }}>CS</div>
        <div className="w-5 h-5 border-2 border-blue-600/30 border-t-blue-600 rounded-full animate-spin" />
      </div>
    </div>
  );
}
