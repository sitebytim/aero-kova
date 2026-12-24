import Link from "next/link";
import { AuthForm } from "./AuthForm";
import { ClubBackground } from "./ClubBackground";

export function MemberGate({ mode }: { mode: "login" | "register" }) {
  return (
    <section className="gate-stage" aria-labelledby="member-gate-title">
      <div className="gate-backdrop" aria-hidden="true">
        <ClubBackground variant="kova" />
        <p className="kova-wordmark">KovΛ</p>
        <p>Kova, after dark.</p>
      </div>
      <div className="gate-sheet" role="dialog" aria-modal="false" aria-labelledby="member-gate-title">
        <p className="eyebrow eyebrow--gold">AERO &amp; KOVA · KOVA — MEMBERS ONLY</p>
        <h1 id="member-gate-title">✦ Kova — members only</h1>
        <p className="gate-copy">
          The club side is for members. Register or log in to continue to the directory,
          contributions, Service Vitrine and prize pool.
        </p>

        <div className="threads-panel" aria-label="Threads quick login unavailable">
          <div>
            <strong>Threads quick login</strong>
            <span>Not available in this standalone build yet. Genuine Threads login needs a Meta developer app, approved domain and redirect URI.</span>
          </div>
          <button type="button" disabled aria-disabled="true">Unavailable</button>
        </div>

        <div className="or-divider"><span>OR WITH EMAIL</span></div>

        <div className="auth-segmented" aria-label="Register or log in">
          <Link href="/register" className={mode === "register" ? "active" : ""} aria-current={mode === "register" ? "page" : undefined}>Register</Link>
          <Link href="/login" className={mode === "login" ? "active" : ""} aria-current={mode === "login" ? "page" : undefined}>Log in</Link>
        </div>

        <AuthForm mode={mode} />
      </div>
    </section>
  );
}
