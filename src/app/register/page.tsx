import { MemberGate } from "@/components/MemberGate";

import type { Metadata } from "next";
export const metadata: Metadata = { title: 'Register member', description: 'Register interest in becoming a KovΛ member.', alternates: { canonical: '/register/' }, openGraph: { title: 'Register member', description: 'Register interest in becoming a KovΛ member.', url: '/register/' } };
export default function RegisterPage() {
  return <MemberGate mode="register" />;
}
