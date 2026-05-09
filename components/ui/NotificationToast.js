import toast from "react-hot-toast";

export const notify = {
  success: (msg) => toast.success(msg),
  error: (msg) => toast.error(msg),
  info: (msg) => toast(msg, { icon: "ℹ️" }),
  loading: (msg) => toast.loading(msg),
  promise: (promise, messages) => toast.promise(promise, messages),
};

export default function NotificationToast() { return null; }
