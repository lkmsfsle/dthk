export type Role = "admin" | "head" | "teacher" | "student";
export interface Actor { id: string; role: Role; subjects: string[] }
export interface Resource { ownerId?: string; subjectId?: string; shared?: boolean }
export type Action =
  | "user.manage" | "audit.read"
  | "question.create" | "question.read" | "question.edit" | "question.approve"
  | "class.manage" | "score.edit" | "stats.subject";

export function can(u: Actor, action: Action, r: Resource = {}): boolean {
  const own = r.ownerId === u.id;
  const mySubject = !!r.subjectId && u.subjects.includes(r.subjectId);
  const staff = u.role === "teacher" || u.role === "head";
  switch (action) {
    case "user.manage":
    case "audit.read": return u.role === "admin";
    case "question.create": return staff && mySubject;
    case "question.read": return u.role === "admin" || (staff && (own || (!!r.shared && mySubject)));
    case "question.edit": return staff && own;
    case "question.approve": return u.role === "head" && mySubject;
    case "class.manage":
    case "score.edit": return staff && own;
    case "stats.subject": return u.role === "admin" || (u.role === "head" && mySubject);
    default: return false;
  }
}
