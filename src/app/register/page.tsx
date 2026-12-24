import Link from "next/link";
import { AuthForm } from "@/components/AuthForm";

export default function RegisterPage() {
  return (
    <section className="panel">
      <h1>Register a member</h1>
      <AuthForm mode="register" />
      <p className="muted">Already a member? <Link href="/login">Sign in</Link></p>
    </section>
  );
}
