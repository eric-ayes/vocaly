"use client";

import { useState } from "react";

export default function WaitlistForm() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "loading" | "done" | "error">("idle");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setState("loading");

    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      if (res.ok) {
        setState("done");
        setEmail("");
      } else {
        setState("error");
      }
    } catch {
      setState("error");
    }
  }

  if (state === "done") {
    return (
      <div className="rounded-xl border border-green-200 bg-green-50 px-6 py-4 text-center">
        <p className="font-medium text-green-800">Ya estás en la lista.</p>
        <p className="mt-1 text-sm text-green-700">
          Te avisamos antes del lanzamiento. Sin spam.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex w-full flex-col gap-3 sm:flex-row">
      <input
        type="email"
        required
        placeholder="tu@email.com"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        disabled={state === "loading"}
        className="flex-1 rounded-lg border border-gray-200 bg-white px-4 py-3 text-gray-900 placeholder-gray-400 focus:border-gray-900 focus:outline-none focus:ring-2 focus:ring-gray-900/10 disabled:opacity-60"
      />
      <button
        type="submit"
        disabled={state === "loading"}
        className="rounded-lg bg-gray-900 px-6 py-3 font-medium text-white transition-colors hover:bg-gray-700 disabled:opacity-60 sm:whitespace-nowrap"
      >
        {state === "loading" ? "Guardando..." : "Quiero acceso"}
      </button>
      {state === "error" && (
        <p className="w-full text-sm text-red-600">
          Algo fue mal. Inténtalo de nuevo.
        </p>
      )}
    </form>
  );
}
