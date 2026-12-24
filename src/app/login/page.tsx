import { MemberGate } from "@/components/MemberGate";

import type { Metadata } from "next";
export const metadata: Metadata = { title: 'Log in', description: 'Log in to the KovΛ members’ club.', alternates: { canonical: '/login/' }, openGraph: { title: 'Log in', description: 'Log in to the KovΛ members’ club.', url: '/login/' } };
export default function LoginPage() {
  return <MemberGate mode="login" />;
}
