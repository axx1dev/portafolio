"use client";

import { useState, type FormEvent } from "react";
import { MdArrowForward, MdAutorenew, MdCheckCircle } from "react-icons/md";
import { Toast, type ToastState } from "./toast";

/*
  Contact form. The behaviour is unchanged from the multi-page version:
  - all three fields are required before anything can be sent,
  - it POSTs { name, email, message } as JSON to /api/contact,
  - success/error feedback is shown with the Toast,
  - the button goes idle -> sending -> sent -> idle.
  Only the presentation is arcade-styled now.
*/

type Status = "idle" | "sending" | "sent";

const FIELD_CLASS =
  "w-full bg-transparent border-0 border-b-2 border-muted-violet text-on-surface font-mono-ui text-mono-ui py-2 px-0 focus:ring-0 focus:border-arcade-yellow transition-colors placeholder:text-surface-bright disabled:opacity-50";
const LABEL_CLASS =
  "block font-label-caps text-label-caps text-muted-violet mb-3 group-focus-within/input:text-arcade-yellow transition-colors";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [toast, setToast] = useState<ToastState>(null);
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  // All three fields must be filled before a message can be sent.
  const isComplete =
    form.name.trim() !== "" &&
    form.email.trim() !== "" &&
    form.message.trim() !== "";

  function updateField(field: keyof typeof form) {
    return (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((prev) => ({ ...prev, [field]: e.target.value }));
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;
    // Guard: never send if any field is empty.
    if (!isComplete) {
      setToast({ kind: "error", message: "Please fill in all fields." });
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          message: form.message.trim(),
        }),
      });

      if (!res.ok) throw new Error("Request failed");

      setStatus("sent");
      setToast({ kind: "success", message: "Message sent successfully." });
      setForm({ name: "", email: "", message: "" });
      // Return the button to its idle state after a short beat.
      setTimeout(() => setStatus("idle"), 2500);
    } catch {
      setStatus("idle");
      setToast({
        kind: "error",
        message: "Something went wrong. Please try again.",
      });
    }
  }

  return (
    <>
      <form
        onSubmit={handleSubmit}
        className="pixel-frame [--frame:var(--color-arcade-yellow)] bg-surface-container/90 p-8 md:p-10 backdrop-blur-sm relative"
      >
        <div className="space-y-8 relative z-10">
          <div className="group/input">
            <label className={LABEL_CLASS} htmlFor="identity">
              Player name
            </label>
            <input
              id="identity"
              name="identity"
              type="text"
              required
              value={form.name}
              onChange={updateField("name")}
              disabled={status === "sending"}
              placeholder="Enter your name"
              className={FIELD_CLASS}
            />
          </div>

          <div className="group/input">
            <label className={LABEL_CLASS} htmlFor="route">
              Email address
            </label>
            <input
              id="route"
              name="route"
              type="email"
              required
              value={form.email}
              onChange={updateField("email")}
              disabled={status === "sending"}
              placeholder="name@domain.ext"
              className={FIELD_CLASS}
            />
          </div>

          <div className="group/input">
            <label className={LABEL_CLASS} htmlFor="payload">
              Message
            </label>
            <textarea
              id="payload"
              name="payload"
              rows={4}
              required
              value={form.message}
              onChange={updateField("message")}
              disabled={status === "sending"}
              placeholder="Tell me about your project..."
              className={`${FIELD_CLASS} resize-none`}
            />
          </div>

          <div className="pt-4">
            <button
              type="submit"
              disabled={status === "sending" || !isComplete}
              className={`pixel-frame [--frame:#000] w-full font-label-caps text-label-caps py-5 transition-transform flex items-center justify-center gap-3 group/btn enabled:hover:-translate-y-0.5 enabled:active:translate-y-0.5 ${
                status === "sent"
                  ? "bg-terminal-green text-obsidian-base"
                  : "bg-arcade-yellow text-obsidian-base"
              } ${status === "sending" ? "opacity-80 cursor-wait" : ""} ${
                !isComplete && status !== "sent"
                  ? "opacity-50 cursor-not-allowed"
                  : ""
              }`}
            >
              <span key={status} className="label-swap flex items-center gap-3">
                {status === "idle" && (
                  <>
                    Send message
                    <MdArrowForward
                      size={14}
                      className="group-hover/btn:translate-x-1 transition-transform"
                    />
                  </>
                )}
                {status === "sending" && (
                  <>
                    Sending
                    <MdAutorenew size={14} className="animate-spin" />
                  </>
                )}
                {status === "sent" && (
                  <>
                    Message sent!
                    <MdCheckCircle size={14} />
                  </>
                )}
              </span>
            </button>
          </div>
        </div>
      </form>

      <Toast toast={toast} onDismiss={() => setToast(null)} />
    </>
  );
}
