"use client";

import { useState } from "react";

const fields = {
  register: [["name", "Your name", "text"], ["restaurantName", "Restaurant name", "text"], ["email", "Email", "email"], ["password", "Password (12+ characters)", "password"]],
  login: [["email", "Email", "email"], ["password", "Password", "password"]],
};

export function AuthForm({ mode }: { mode: "login" | "register" }) {
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const title = mode === "login" ? "Log in" : "Register your restaurant";

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setError("");
    try {
      const response = await fetch(`/api/auth/${mode}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(event.currentTarget))),
      });
      const data = await response.json();
      if (response.ok) return window.location.assign("/dashboard");
      setError(data.details ? "Check each field. The password needs 12 or more characters." : data.error);
    } catch {
      setError("Could not reach the server. Please try again.");
    }
    setBusy(false);
  }

  return (
    <main className="mx-auto max-w-sm px-6 py-16">
      <h1 className="text-3xl font-bold">{title}</h1>
      <form method="post" onSubmit={submit} className="mt-6 space-y-4">
        {fields[mode].map(([id, label, type]) => (
          <label key={id} className="block">
            {label}
            <input name={id} type={type} required className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2" />
          </label>
        ))}
        {error && <p role="alert" className="text-red-700">{error}</p>}
        <button disabled={busy} className="w-full rounded-md bg-emerald-600 py-3 font-semibold text-white disabled:opacity-60">
          {busy ? "Please wait..." : title}
        </button>
      </form>
      <a href={mode === "login" ? "/register" : "/login"} className="mt-4 inline-block underline">
        {mode === "login" ? "Register a new restaurant" : "I already have an account"}
      </a>
    </main>
  );
}
