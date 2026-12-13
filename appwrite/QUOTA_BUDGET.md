# Appwrite free quota budget

## Provider allowance snapshot (verify before launch)

Appwrite pricing page currently lists Free limits including: 2 projects; 1 TablesDB/project; 1 bucket/project; 2 Functions/project; 75K monthly active users; 500K DB reads; 250K DB writes; 2GB storage; 5GB bandwidth; 750K function executions; resources shared across the organization's projects. Free project may pause after one week of inactivity.

## Internal safety budgets

Start alerts at 70% of each applicable Appwrite allowance. Target values are operational guardrails, not provider guarantees. If usage dashboard has no alert automation on Free, manual owner review is required before each busy school period.

| Metric | Hard behavior at internal budget |
|---|---|
| DB read/write | disable expensive dashboards/reports; keep essential login/attempt save priority; stop bulk imports |
| Storage | reject new optional media upload; preserve existing submission; do not delete evidence without policy |
| Bandwidth | compress/resize static media; use local assets; avoid duplicate download |
| Function executions | collapse client requests; use batch; disable repeated polling and optional jobs |
| Email | throttle and batch; keep auth-critical messages prioritized; don't retry storm |
| project inactivity | owner manually confirms state before a high-stakes session; no keepalive/ping trick |

## If quota is exhausted

- Show a clear code (`QUOTA_EXCEEDED`) and whether draft remains local.
- Do not accept a high-stakes submit that cannot be confirmed by server.
- Do not auto-create another project, switch to another backend, add a card or upgrade.
- Preserve request IDs and retry only when safe.
- Admin/operator reviews usage and decides whether to wait for reset, reduce usage or approve a paid plan outside the default zero-cost project.
