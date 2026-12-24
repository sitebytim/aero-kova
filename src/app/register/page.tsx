import Link from "next/link";
import { AuthForm } from "@/components/AuthForm";
import { RingGemHero } from "@/components/RingGemHero";

export default function RegisterPage() {
  return (
    <>
      <section className="hero hero--kova hero--compact">
        <RingGemHero variant="kova" compact />
        <p className="kova-wordmark">KovΛ</p>
        <h1>Register a member</h1>
      </section>
      <section className="panel panel--gate">
      <AuthForm mode="register" />
      <p className="muted">Already a member? <Link href="/login">Sign in</Link></p>
      </section>
    </>
  );
}
