export type Role = "member" | "administrator" | "founder";

export interface SessionMember {
  id: string;
  name: string;
  role: Role;
}

export function canAccessMemberArea(member: SessionMember | null): member is SessionMember {
  return member !== null;
}

export function canAccessAdmin(member: SessionMember | null): boolean {
  return member?.role === "administrator" || member?.role === "founder";
}

export function publicMemberView(member: SessionMember) {
  // Never expose email, dues, baubles, or administrator status in directory views.
  return { id: member.id, name: member.name, isFounder: member.role === "founder" };
}
