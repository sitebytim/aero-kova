"use client";

import { useState } from "react";

export function VitrineInterestForm() {
  const [message, setMessage] = useState<string>("");
  const [error, setError] = useState<string>("");

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");
    setError("");
    const form = new FormData(event.currentTarget);
    let response: Response;
    try { response = await fetch(`${process.env.NEXT_PUBLIC_STATIC_BASE_PATH || ""}/api/vitrine-interest`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(Object.fromEntries(form.entries())),
    }); } catch { setError("Interest registration is unavailable on this static page. Please use the full Aero & Kova app."); return; }
    const data = await response.json().catch(() => ({}));
    if (!response.ok) setError(data.error ?? "Interest registration is unavailable on this static page. Please use the full Aero & Kova app.");
    else setMessage("Interest saved privately for the dispatch desk.");
  }

  return (
    <form className="stack" onSubmit={submit}>
      <label>Preferred role
        <select name="preferredRole" defaultValue="either">
          <option value="kova_host">Kova host</option>
          <option value="aero_host">Aero host</option>
          <option value="either">Either</option>
        </select>
      </label>
      <label>Availability<input name="availability" placeholder="Weekends, evenings…" /></label>
      <label>Skills / languages<input name="skillsLanguages" /></label>
      <label>Certification status
        <select name="certificationStatus" defaultValue="interested">
          <option value="interested">Interested</option>
          <option value="certification_pending">Certification pending</option>
          <option value="certified">Certified</option>
        </select>
      </label>
      <label>Note<textarea name="note" rows={3} /></label>
      {error && <p className="error">{error}</p>}
      {message && <p className="success">{message}</p>}
      <button className="primary" type="submit">Save interest</button>
    </form>
  );
}
