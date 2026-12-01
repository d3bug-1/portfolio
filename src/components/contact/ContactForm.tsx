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

  const fields: { key: keyof FormState; label: string; type: string; rows?: number; autoComplete?: string }[] = [
    { key: "name", label: "Name", type: "text", autoComplete: "name" },
    { key: "email", label: "Email", type: "email", autoComplete: "email" },
    { key: "message", label: "Message", type: "textarea", rows: 4 },
  ];

  if (status === "sent") {
    return (
      <motion.div
        role="status"
        aria-live="polite"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center rounded-xl border border-accent/40 bg-accent/5 p-8"
      >
        <p className="font-mono text-accent text-[0.875rem] mb-2">● MESSAGE SENT</p>
        <p className="text-secondary text-[0.9375rem]">Thanks for reaching out — I'll get back to you soon.</p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-5 min-h-[44px] px-4 py-2 font-mono text-[0.8125rem] text-secondary hover:text-accent active:text-accent/80 transition-colors duration-fast ease-standard rounded"
        >
          Send another message
        </button>
      </motion.div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="text-left" noValidate>
      {fields.map((field) => {
        const errorMessage = errors[field.key];
        const errorId = errorMessage ? `${field.key}-error` : undefined;
        return (
          <div key={field.key} className="mb-4">
            <label
              htmlFor={field.key}
              className="block text-[0.75rem] font-mono font-medium uppercase tracking-[0.08em] text-secondary mb-2"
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
                aria-invalid={Boolean(errorMessage)}
                aria-describedby={errorId}
                className="w-full bg-surface border border-border-control rounded-lg px-3.5 py-2.5 text-[0.9375rem] text-ink placeholder:text-muted resize-y transition-colors duration-base ease-standard hover:border-accent/60 focus:border-accent"
              />
            ) : (
              <input
                id={field.key}
                type={field.type}
                autoComplete={field.autoComplete}
                value={form[field.key]}
                onChange={(e) => setForm((f) => ({ ...f, [field.key]: e.target.value }))}
                aria-invalid={Boolean(errorMessage)}
                aria-describedby={errorId}
                className="w-full min-h-[44px] bg-surface border border-border-control rounded-lg px-3.5 py-2.5 text-[0.9375rem] text-ink placeholder:text-muted transition-colors duration-base ease-standard hover:border-accent/60 focus:border-accent"
              />
            )}
            {errorMessage && (
              <p id={errorId} className="mt-1.5 text-[0.8125rem] text-red-400 font-mono">
                {errorMessage}
              </p>
            )}
          </div>
        );
      })}

      <Button type="submit" variant="outline" disabled={status === "sending"} className="w-full mt-1">
        {status === "sending" ? "Sending..." : "Send Message"}
      </Button>

      {status === "error" && (
        <p role="alert" className="mt-3 text-[0.8125rem] text-red-400 font-mono text-center">
          Something went wrong — please try again.
        </p>
      )}
    </form>
  );
}
