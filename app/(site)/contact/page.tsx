"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { Reveal } from "../../components/motion";
import { Toast, type ToastState } from "../../components/toast";

/* Contact: The Final Boss — comm-link header, status card and transmit form. */

type Status = "idle" | "sending" | "sent";

const SOCIALS = [
  { label: "GITHUB", href: "https://github.com/axx1dev" },
  { label: "LINKEDIN", href: "https://www.linkedin.com/in/axel-palacios-66a8aa118/" },
];

export default function ContactPage() {
  const [status, setStatus] = useState<Status>("idle");
  const [toast, setToast] = useState<ToastState>(null);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const formRef = useRef<HTMLFormElement>(null);

  // F10 (or Ctrl/Cmd+Enter) submits the form, like the on-screen function bar.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "F10" || ((e.ctrlKey || e.metaKey) && e.key === "Enter")) {
        e.preventDefault();
        formRef.current?.requestSubmit();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // All three fields must be filled before a message can be sent.
  const isComplete =
    form.name.trim() !== "" &&
    form.email.trim() !== "" &&
    form.message.trim() !== "";

  function updateField(field: keyof typeof form) {
    return (
      e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => setForm((prev) => ({ ...prev, [field]: e.target.value }));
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
    <main className="pt-[40px] pb-[40px] md:pt-40 md:pb-section-gap px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto min-h-[90vh] flex flex-col justify-center">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter items-start">
        {/* Left column: header + status */}
        <Reveal className="md:col-span-5 md:col-start-2 mb-12 md:mb-0">
          <div className="inline-flex items-center gap-2 mb-4">
            <span className="w-8 h-px bg-electric-cyan" />
            <span className="font-label-caps text-label-caps text-electric-cyan uppercase tracking-[0.3em]">
              System Identity
            </span>
          </div>
          <h1 className="font-headline-lg-mobile md:font-headline-xl text-headline-lg-mobile md:text-headline-xl text-on-surface mb-6">
            CONTACT<span className="text-electric-cyan">_ME</span>
          </h1>
          <p className="font-body-lg text-body-lg text-lavender-dust max-w-2xl border-l-2 border-muted-violet pl-4 mb-12">
            Secure channel ready for transmission. Initiate handshake below to
            transmit messages to me.
          </p>

          <div className="bg-surface-container-low border border-glass-edge p-6 card-clip relative overflow-hidden group">
            <div className="absolute inset-0 bg-electric-cyan/0 group-hover:bg-electric-cyan/5 transition-colors duration-500" />
            <div className="flex items-center gap-4 mb-6 relative z-10">
              <div className="w-3 h-3 rounded-full bg-terminal-green shadow-[0_0_10px_#39ff14] animate-pulse" />
              <span className="font-label-caps text-label-caps text-on-surface tracking-widest">
                SYSTEM STATUS: ONLINE
              </span>
            </div>
            <div className="flex flex-col gap-4 relative z-10">
              {SOCIALS.map((item) => (
                <a
                  target="_blank"
                  key={item.label}
                  href={item.href}
                  className="flex items-center gap-3 text-lavender-dust hover:text-electric-cyan transition-colors group/link"
                >
                  <span className="font-mono-ui text-mono-ui text-muted-violet group-hover/link:text-electric-cyan">
                    &gt;
                  </span>
                  <span className="font-mono-ui text-mono-ui border-b border-transparent group-hover/link:border-electric-cyan transition-all pb-0.5">
                    {item.label}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Right column: form */}
        <Reveal delay={0.15} className="md:col-span-5 md:col-start-8">
          <form
            ref={formRef}
            onSubmit={handleSubmit}
            autoComplete="off"
            className="bg-black border border-white/15 rounded-lg overflow-hidden font-mono text-[13px] md:text-sm text-white/90 shadow-[0_20px_60px_rgba(0,0,0,0.6),0_0_40px_rgba(255,255,255,0.06)]"
          >
            {/* Window title bar */}
            <div className="flex items-center gap-2 bg-[#161618] border-b border-white/10 px-4 py-2.5">
              <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
              <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
              <span className="h-3 w-3 rounded-full bg-[#28c840]" />
              <span className="ml-3 text-xs text-white/50 truncate">
                guest@axel: ~/contact
              </span>
            </div>

            <div className="p-5 md:p-6 space-y-3">
              <p className="text-white/45">Last login: today on ttys001</p>
              <p>
                <span className="text-terminal-green">guest@axel</span>
                <span className="text-white/50">:</span>
                <span className="text-white/80">~/contact</span>
                <span className="text-white/50">$ </span>
                ./transmit.sh --secure
              </p>
              <p className="text-white/45">
                [ <span className="text-terminal-green">OK</span> ] channel
                established. Fill in the fields, then press F10.
              </p>

              <div className="pt-3 space-y-4">
                <label htmlFor="identity" className="flex items-baseline gap-2">
                  <span className="shrink-0 text-white/60">&gt; name:</span>
                  <input
                    id="identity"
                    name="identity"
                    type="text"
                    required
                    value={form.name}
                    onChange={updateField("name")}
                    disabled={status === "sending"}
                    placeholder="your name"
                    className="min-w-0 flex-1 bg-transparent border-0 p-0 text-white caret-white outline-none focus:ring-0 placeholder:text-white/25 disabled:opacity-50"
                  />
                </label>

                <label htmlFor="route" className="flex items-baseline gap-2">
                  <span className="shrink-0 text-white/60">&gt; email:</span>
                  <input
                    id="route"
                    name="route"
                    type="email"
                    required
                    value={form.email}
                    onChange={updateField("email")}
                    disabled={status === "sending"}
                    placeholder="name@domain.com"
                    className="min-w-0 flex-1 bg-transparent border-0 p-0 text-white caret-white outline-none focus:ring-0 placeholder:text-white/25 disabled:opacity-50"
                  />
                </label>

                <label htmlFor="payload" className="block">
                  <span className="block text-white/60 mb-1">&gt; message:</span>
                  <textarea
                    id="payload"
                    name="payload"
                    rows={5}
                    required
                    value={form.message}
                    onChange={updateField("message")}
                    disabled={status === "sending"}
                    placeholder="type your message here..."
                    className="w-full resize-none bg-white/[0.03] border border-white/10 rounded p-3 text-white caret-white outline-none focus:border-white/40 focus:ring-0 placeholder:text-white/25 disabled:opacity-50"
                  />
                </label>
              </div>

              <p className="text-white/45 pt-1">
                <span className="text-white/50">$ </span>
                <span className="inline-block h-4 w-2 translate-y-0.5 bg-white animate-pulse" />
              </p>
            </div>

            {/* htop-style function bar */}
            <div className="flex items-stretch border-t border-white/10 text-xs">
              <button
                type="submit"
                disabled={status === "sending" || !isComplete}
                className={`flex-1 flex items-center gap-2 px-4 py-2.5 text-left font-bold transition-colors ${
                  status === "sent"
                    ? "bg-terminal-green text-black"
                    : "bg-white text-black hover:bg-white/85"
                } ${
                  !isComplete && status !== "sent"
                    ? "opacity-40 cursor-not-allowed"
                    : ""
                } ${status === "sending" ? "cursor-wait" : ""}`}
              >
                <span>F10</span>
                <span className="bg-black text-white px-2 py-0.5">
                  {status === "idle" && "TRANSMIT"}
                  {status === "sending" && "TRANSMITTING..."}
                  {status === "sent" && "PACKET_DELIVERED"}
                </span>
              </button>
              <span className="hidden sm:flex items-center gap-2 px-4 text-white/50">
                <span className="text-white">F1</span>
                <span className="bg-white/10 px-2 py-0.5">HELP</span>
              </span>
            </div>
          </form>
        </Reveal>
      </div>

      <Toast toast={toast} onDismiss={() => setToast(null)} />
    </main>
  );
}
