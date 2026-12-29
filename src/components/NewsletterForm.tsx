"use client";

import { useState } from "react";
import { showToast } from "./showToast";

export function NewsletterForm() {
  const [email, setEmail] = useState("");

  async function subscribe() {
    if (!email.trim()) return showToast("Please enter your email address.", "error");
    try {
      const res = await fetch("/api/newsletter/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim() }),
      });
      const data = (await res.json()) as { success: boolean; message: string };
      showToast(data.message, data.success ? "success" : "error");
      if (data.success) setEmail("");
    } catch {
      showToast("Network error. Please try again.", "error");
    }
  }

  return (
    <div className="newsletter-form">
      <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="your@email.com" aria-label="Email" />
      <button onClick={subscribe} type="button" aria-label="Subscribe">→</button>
    </div>
  );
}
