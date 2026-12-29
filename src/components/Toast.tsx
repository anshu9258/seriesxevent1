"use client";

import { useEffect, useState } from "react";
import type { ToastType } from "./showToast";

export function Toast() {
  const [toast, setToast] = useState<{ message: string; type: ToastType }>({ message: "", type: "success" });
  const [show, setShow] = useState(false);

  useEffect(() => {
    let timer: number;
    const onToast = (event: Event) => {
      setToast((event as CustomEvent<{ message: string; type: ToastType }>).detail);
      setShow(true);
      window.clearTimeout(timer);
      timer = window.setTimeout(() => setShow(false), 4000);
    };
    window.addEventListener("toast", onToast);
    return () => {
      window.removeEventListener("toast", onToast);
      window.clearTimeout(timer);
    };
  }, []);

  return (
    <div id="toast" role="status" className={show ? `show ${toast.type}` : ""}>
      <span className="toast-icon">{toast.type === "success" ? "✓" : "✕"}</span>
      <span className="toast-msg">{toast.message}</span>
    </div>
  );
}
