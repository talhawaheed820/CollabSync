import "@/styles/globals.css";
import { AuthProvider } from "@/lib/authContext";
import { WorkspaceProvider } from "@/lib/workspaceContext";
import { Toaster } from "react-hot-toast";

export default function App({ Component, pageProps }) {
  const getLayout = Component.getLayout || ((page) => page);
  return (
    <AuthProvider>
      <WorkspaceProvider>
        {getLayout(<Component {...pageProps} />)}
        <Toaster
          position="bottom-right"
          toastOptions={{
            style: {
              background: "#111118",
              color: "#f0f0f8",
              border: "1px solid rgba(255,255,255,0.08)",
              borderRadius: "12px",
              fontSize: "14px",
            },
            success: { iconTheme: { primary: "#22c55e", secondary: "#111118" } },
            error: { iconTheme: { primary: "#ef4444", secondary: "#111118" } },
          }}
        />
      </WorkspaceProvider>
    </AuthProvider>
  );
}
