import { useState } from "react";
import type { FormEvent } from "react";
import { motion } from "framer-motion";
import { Button } from "../ui/Button";

type Status = "idle" | "sending" | "sent" | "error";

interface FormState {
  name: string;
  email: string;
  message: string;
}

const initialState: FormState = { name: "", email: "", message: "" };

export function ContactForm() {
  const [form, setForm] = useState<FormState>(initialState);
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Partial<FormState>>({});

  function validate(): boolean {
    const next: Partial<FormState> = {};
    if (!form.name.trim()) next.name = "Name is required";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) next.email = "Enter a valid email";
    if (form.message.trim().length < 10) next.message = "Message should be at least 10 characters";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!validate()) return;

    setStatus("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          access_key: "86a24ec9-71e6-4ee5-a2c7-9705b21415f6",
          name: form.name,
          email: form.email,
          message: form.message,
        }),
      });
      const data = await res.json();
      if (!data.success) throw new Error(data.message ?? "Submission failed");

      setStatus("sent");
      setForm(initialState);
    } catch {
      setStatus("error");
    }
  }

  const fields: { key: keyof FormState; label: string; type: string; rows?: number }[] = [
    { key: "name", label: "Name", type: "text" },
    { key: "email", label: "Email", type: "email" },
    { key: "message", label: "Message", type: "textarea", rows: 5 },
  ];

  if (status === "sent") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-[440px] mx-auto text-center rounded-xl border border-accent/30 bg-accent/5 p-8"
      >
        <p className="font-mono text-accent text-sm mb-2">● MESSAGE SENT</p>
        <p className="text-muted text-sm">Thanks for reaching out — I'll get back to you soon.</p>
        <button
          onClick={() => setStatus("idle")}
          className="mt-5 font-mono text-xs text-muted-dim hover:text-accent transition-colors"
        >
          send another message
        </button>
      </motion.div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="max-w-[440px] mx-auto text-left" noValidate>
      {fields.map((field) => (
        <div key={field.key} className="mb-6">
          <label
            htmlFor={field.key}
            className="block text-[11px] font-mono font-medium uppercase tracking-wide text-muted mb-2"
          >
            {field.label}
          </label>
          {field.type === "textarea" ? (
            <textarea
              id={field.key}
              rows={field.rows}
              value={form[field.key]}
              onChange={(e) => setForm((f) => ({ ...f, [field.key]: e.target.value }))}
              placeholder="Have a question?"
              className="w-full bg-surface border border-border rounded-lg px-3.5 py-2.5 text-sm text-ink resize-y transition-all duration-200 focus:outline-none focus:border-accent focus:shadow-[0_0_0_3px_rgba(94,234,212,0.2)]"
            />
          ) : (
            <input
              id={field.key}
              type={field.type}
              value={form[field.key]}
              onChange={(e) => setForm((f) => ({ ...f, [field.key]: e.target.value }))}
              className="w-full bg-surface border border-border rounded-lg px-3.5 py-2.5 text-sm text-ink transition-all duration-200 focus:outline-none focus:border-accent focus:shadow-[0_0_0_3px_rgba(94,234,212,0.2)]"
            />
          )}
          {errors[field.key] && (
            <p className="mt-1.5 text-xs text-red-400 font-mono">{errors[field.key]}</p>
          )}
        </div>
      ))}

      <Button type="submit" variant="outline" disabled={status === "sending"} className="w-full">
        {status === "sending" ? "sending..." : "Send Message"}
      </Button>

      {status === "error" && (
        <p className="mt-3 text-xs text-red-400 font-mono text-center">
          Something went wrong — please try again.
        </p>
      )}
    </form>
  );
}
