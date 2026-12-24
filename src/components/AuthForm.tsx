"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export function AuthForm({ mode }: { mode: "login" | "register" }) {
  const router = useRouter();
  const [error, setError] = useState("");

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    const form = new FormData(event.currentTarget);
    const response = await fetch(`/api/auth/${mode}`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(Object.fromEntries(form.entries())),
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
      setError(data.error ?? "Something went wrong.");
      return;
    }
    router.push("/kova");
    router.refresh();
  }

  return (
    <form className="stack auth-form" onSubmit={submit}>
      {mode === "register" && (
        <>
          <label>Name<input name="name" required autoComplete="name" /></label>
          <label>Dues pathway
            <select name="duesPathway" defaultValue="employment">
              <option value="employment">Employment / service</option>
              <option value="donation">Donation</option>
              <option value="employ_members">Employ members</option>
              <option value="undecided">Undecided</option>
            </select>
          </label>
        </>
      )}
      <label>Email<input name="email" type="email" required autoComplete="email" /></label>
      <label>Password<input name="password" type="password" required minLength={12} autoComplete={mode === "register" ? "new-password" : "current-password"} /></label>
      {error && <p className="error">{error}</p>}
      <button className="primary" type="submit">{mode === "register" ? "Register member" : "Log in"}</button>
      <p className="muted auth-note">Email and password are the working route in this standalone build. If the local database is not configured yet, this form will say so honestly.</p>
    </form>
  );
}
