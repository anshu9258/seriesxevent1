export type ToastType = "success" | "error";

export function showToast(message: string, type: ToastType = "success") {
  window.dispatchEvent(new CustomEvent("toast", { detail: { message, type } }));
}
