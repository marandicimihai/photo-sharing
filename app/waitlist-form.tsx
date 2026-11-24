"use client";

import { useState } from "react";
import type { FormEvent } from "react";

export default function WaitlistForm({ source }: { source?: string }) {
  const [status, setStatus] = useState<
    "ready" | "pending" | "success" | "error"
  >("ready");
  const [error, setError] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "pending" || status === "success") return;
    const data = new FormData(event.currentTarget);
    setStatus("pending");
    try {
      const response = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: data.get("email"),
          website: data.get("website"),
          source,
        }),
        signal: AbortSignal.timeout(15000),
      });
      if (!response.ok) {
        const result = await response.json().catch(() => null);
        setError(
          response.status === 429
            ? "Too many attempts. Please wait a minute and try again."
            : (result?.message ??
                "Couldn’t save your email. Please try again."),
        );
        setStatus("error");
        return;
      }
      setStatus("success");
    } catch {
      setError("Couldn’t save your email. Please try again.");
      setStatus("error");
    }
  }

  const done = status === "success";
  const pending = status === "pending";

  return (
    <form className="waitlist" onSubmit={submit} aria-label="Launch waitlist">
      <label htmlFor="email">Email address</label>
      <div className="form-row">
        <input
          type="email"
          id="email"
          name="email"
          autoComplete="email"
          placeholder="you@example.com"
          maxLength={254}
          required
          readOnly={pending || done}
          aria-describedby="waitlist-message"
        />
        <button
          className="button"
          type="submit"
          aria-disabled={pending || done}
        >
          {done
            ? "You’re on the list"
            : pending
              ? "Joining…"
              : "Notify me at launch"}
          {!pending && <span aria-hidden="true">{done ? "✓" : "↗"}</span>}
        </button>
      </div>
      <div className="trap" aria-hidden="true">
        <label htmlFor="website">Leave this field empty</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <p
        id="waitlist-message"
        className={`form-message ${status}`}
        role="status"
      >
        {done
          ? "You’re on the list. We’ll email you at launch."
          : status === "error"
            ? error
            : pending
              ? "Saving your email…"
              : "We’ll email you when the app is ready to download."}
      </p>
    </form>
  );
}
