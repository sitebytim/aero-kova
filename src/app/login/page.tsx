import Link from "next/link";
import { AuthForm } from "@/components/AuthForm";

export default function LoginPage() {
  return (
    <section className="panel">
      <h1>Members</h1>
      <AuthForm mode="login" />
      <p className="muted">New here? <Link href="/register">Register</Link></p>
    </section>
  );
}
