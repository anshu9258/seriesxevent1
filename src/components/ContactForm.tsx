"use client";

import { useState } from "react";
import { WHATSAPP_URL } from "@/lib/site";
import { showToast } from "./showToast";

interface ApiResponse {
  success: boolean;
  message: string;
  data?: Record<string, string>;
}

export function ContactForm() {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sending, setSending] = useState(false);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setErrors({});
    setSending(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      const data = (await res.json()) as ApiResponse;
      if (data.success) {
        showToast(data.message, "success");
        form.reset();
        window.setTimeout(() => {
          window.location.href = WHATSAPP_URL;
        }, 1500);
      } else {
        setErrors(data.data ?? {});
        showToast(data.message || "Please check the form and try again.", "error");
      }
    } catch {
      showToast("Network error. Please try again later.", "error");
    } finally {
      setSending(false);
    }
  }

  const field = (name: string) => ({ id: name, name, className: errors[name] ? "error" : undefined });
  const error = (name: string) => <span className="field-error">{errors[name]}</span>;

  return (
    <form className="contact-form" onSubmit={submit}>
      <div className="form-row">
        <div className="form-group">
          <label htmlFor="firstName">First Name *</label>
          <input type="text" {...field("firstName")} placeholder="John" required />
          {error("firstName")}
        </div>
        <div className="form-group">
          <label htmlFor="lastName">Last Name *</label>
          <input type="text" {...field("lastName")} placeholder="Doe" required />
          {error("lastName")}
        </div>
      </div>
      <div className="form-group">
        <label htmlFor="email">Email *</label>
        <input type="email" {...field("email")} placeholder="honey@example.com" required />
        {error("email")}
      </div>
      <div className="form-group">
        <label htmlFor="phone">Phone</label>
        <input type="tel" {...field("phone")} placeholder="+91 8929830925" />
      </div>
      <div className="form-group">
        <label htmlFor="eventType">Event Type</label>
        <select id="eventType" name="eventType">
          <option value="">Select an event type</option>
          <option>Wedding / Homecoming</option>
          <option>Concert / Festival</option>
          <option>Corporate Event</option>
          <option>Birthday Party</option>
          <option>Other</option>
        </select>
      </div>
      <div className="form-group">
        <label htmlFor="message">Message *</label>
        <textarea {...field("message")} placeholder="Tell us about your event ideas..." required />
        {error("message")}
      </div>
      <button type="submit" disabled={sending} className={`btn-primary${sending ? " btn-loading" : ""}`} style={{ fontFamily: "'Outfit', sans-serif", fontSize: "0.85rem" }}>
        {sending ? "Sending..." : "Send Message →"}
      </button>
    </form>
  );
}
