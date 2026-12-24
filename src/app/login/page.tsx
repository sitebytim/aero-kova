import Link from "next/link";
import { AuthForm } from "@/components/AuthForm";
import { RingGemHero } from "@/components/RingGemHero";

export default function LoginPage() {
  return (
    <>
      <section className="hero hero--kova hero--compact">
        <RingGemHero variant="kova" compact />
        <p className="kova-wordmark">KovΛ</p>
        <h1>Members</h1>
      </section>
      <section className="panel panel--gate">
      <AuthForm mode="login" />
      <p className="muted">New here? <Link href="/register">Register</Link></p>
      </section>
    </>
  );
}
