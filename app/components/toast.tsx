"use client";

import { useSyncExternalStore, type CSSProperties } from "react";
import { createPortal } from "react-dom";
import { MdCheckCircle, MdError } from "react-icons/md";

export type ToastKind = "success" | "error";

export type ToastState = {
  kind: ToastKind;
  message: string;
} | null;

const subscribeNothing = () => () => {};

/*
  Fixed toast in the arcade pixel-frame style.
  Rendered via a portal into document.body so it floats above every
  container (avoiding clip-path / stacking-context clipping on the page).
  - success -> electric-cyan frame
  - error   -> arcade-red frame
  Sits above the mobile bottom nav on phones, bottom-right on desktop.
  Click to dismiss.
*/
export function Toast({
  toast,
  onDismiss,
}: {
  toast: ToastState;
  onDismiss: () => void;
}) {
  // false on the server and during hydration, true afterwards.
  const mounted = useSyncExternalStore(
    subscribeNothing,
    () => true,
    () => false
  );

  if (!mounted || !toast) return null;

  const isSuccess = toast.kind === "success";

  return createPortal(
    <div className="pointer-events-none fixed inset-x-0 bottom-28 md:bottom-6 z-[9999] flex justify-end px-6">
      <div
        key={toast.message}
        role="status"
        aria-live="polite"
        onClick={onDismiss}
        style={
          {
            "--frame": isSuccess
              ? "var(--color-electric-cyan)"
              : "var(--color-arcade-red)",
          } as CSSProperties
        }
        className={`toast-in pixel-frame pointer-events-auto flex items-center gap-3 px-5 py-4 backdrop-blur-md cursor-pointer max-w-sm ${
          isSuccess
            ? "bg-obsidian-base/90 text-electric-cyan"
            : "bg-obsidian-base/90 text-arcade-red"
        }`}
      >
        {isSuccess ? <MdCheckCircle size={18} /> : <MdError size={18} />}
        <span className="font-mono-ui text-mono-ui">{toast.message}</span>
      </div>
    </div>,
    document.body
  );
}
