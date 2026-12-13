# Appwrite permission matrix — setup and tests

## Project-wide safe defaults

- Disable broad anonymous access to the project data.
- Every sensitive table: Row Security **ON**.
- Table permissions: deny by default; add only the minimum needed. Never grant `Role.any()` for private data.
- Every sensitive bucket: File Security ON; bucket is private.
- Client can only use public Appwrite endpoint/project ID; API key is server-only.
- `$permissions` must be generated/updated by Function, not accepted from client payload.

## Access matrix

| Resource | Anonymous | Own user | Student same class | Teacher owner | Head same subject | Admin |
|---|---|---|---|---|---|---|
| active subject projection | read | read | read | read | read | CRUD |
| user profile | — | read limited fields/update safe fields | — | roster-safe fields only | subject roster fields only | managed CRUD |
| class | — | own class summary | own class summary | own class CRUD | policy-specific read | CRUD |
| class membership | — | own membership | own membership | class roster | subject policy | CRUD |
| question bank | — | own questions | — | own questions | pending/shared subject review | audit/read |
| exam source/answer key | — | — | — | owner | policy-limited | emergency support with audit |
| published assignment | — | — | own active class | owner class | policy-limited | read/support |
| attempt answer | — | own student attempt | — | students in own class per grading policy | — | audited support only |
| grade/result | — | own after release | own after release | own class | aggregate by subject | system overview |
| submission files | — | own files | — | assigned class only | — | audited support |
| notifications | — | own | — | own | own | system notices only |
| audit | — | — | — | — | — | read; append server-only |

The matrix is a domain policy. Appwrite ACL grants are only one implementation layer; Function checks remain mandatory for relationships (same class/subject/teacher).

## Permission tests required

Create synthetic accounts for:

- `admin-1`
- `head-math`
- `teacher-math-A`
- `teacher-math-B`
- `student-class-A`
- `student-class-B`

Required tests:
1. Student A cannot read Student B profile/attempt/submission.
2. Student cannot create or alter role/permission/grade/assignment.
3. Teacher A cannot read or mutate Teacher B class/exam/questions/attempts.
4. Head Math can review only Math-subject pending questions.
5. Teacher cannot view answer key via client SDK, list rows, realtime, file preview, query, export or error payload.
6. Admin actions are logged; ordinary user cannot read audit.
7. Function with server key rejects unauthorized actor before privileged DB operation.
8. Table-wide read is absent on all private tables.
9. Private files cannot be retrieved by guessing file ID.
10. Locked/pending/unverified user cannot invoke protected business actions.
