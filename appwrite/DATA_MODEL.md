# Appwrite TablesDB — data model catalogue

> Tên ID/column là canonical names đề xuất. Tạo từng bảng/column trong Appwrite Console/CLI theo version đang dùng; không giả định `database/schema.sql` tự import được. Use `$id` = stable row id; `users.$id` equals Appwrite Auth User ID.

## General conventions

- IDs: opaque UUID/ID.unique, no email/phone/student names in IDs.
- Time: integer epoch milliseconds UTC (hoặc Appwrite datetime thống nhất toàn project; không trộn format trong cùng cột).
- Scores: integer scaled ×100.
- JSON config: only validated bounded data; prefer typed columns for query fields.
- Every table: explicit columns, required flags, length limits, indexes and Row Security.
- Do not store password, password hash, salt, session, JWT, recovery secret or MFA recovery code.

## Tables

| Table | Primary columns | Key indexes | Notes |
|---|---|---|---|
| `users` | `role`, `status`, `username`, `full_name`, `plain_font`, `must_change`, `created_at`, `deleted_at` | unique username; role/status | `$id` equals Auth user ID; no email/password/session data |
| `subjects` | `name`, `exam_template`, `active` | unique name, active | public read projection for active subjects only |
| `teacher_subjects` | `user_id`, `subject_id`, `is_head` | unique user+subject; subject+is_head | admin-managed assignment |
| `classes` | `teacher_id`, `subject_id`, `name`, `grade`, `school_year`, `join_code_hash`, `archived` | teacher+archived; subject+year; join-code hash unique | store hash of invite code, not raw join code |
| `class_members` | `class_id`, `student_id`, `status`, `joined_at` | unique class+student; student+status | membership authority |
| `question_groups` | `teacher_id`, `passage`, `audio_file_id` | teacher | audio file reference to private bucket |
| `questions` | `teacher_id`, `subject_id`, `group_id`, `type`, `grade`, `topic`, `level`, `content`, `answer_key`, `visibility`, `content_hash`, `created_at`, `deleted_at` | teacher+subject+level; subject+visibility; group | answer_key excluded from student projection |
| `rubrics` | `teacher_id`, `subject_id`, `title`, `criteria` | teacher+subject | server-only until release/grade context |
| `exams` | `teacher_id`, `subject_id`, `title`, `duration_min`, `config`, `created_at`, `deleted_at` | teacher+subject+created_at | owner only |
| `exam_items` | `exam_id`, `position`, `part`, `points`, `question_id`, `rubric_id` | unique exam+position; question | source test structure; keep private |
| `assignments` | `exam_id`, `class_id`, `snapshot`, `snapshot_version`, `variants`, `secret_hash`, `open_at`, `close_at`, `duration_min`, `max_attempts`, `score_policy`, `show_result`, `security`, `late_policy`, `access_code_hash`, `released_at` | class+close_at; exam | no raw secret; snapshot server-only |
| `overrides` | `assignment_id`, `student_id`, `close_at`, `extra_min`, `extra_attempts`, `reason`, `created_by`, `created_at` | unique assignment+student | admin/teacher only; audit reason |
| `extension_requests` | `assignment_id`, `student_id`, `reason`, `status`, `created_at` | assignment+status; student+status | students create request via Function |
| `attempts` | `assignment_id`, `student_id`, `attempt_no`, `variant_code`, `font_id`, `status`, `started_at`, `deadline_at`, `submitted_at`, `answers`, `seq`, `device_token_hash`, `auto_score`, `manual_score`, `detail`, `events` | unique assignment+student+attempt_no; student+started_at; deadline+status | response projection controls answer key/results |
| `attempt_files` | `attempt_id`, `question_id`, `storage_file_id`, `annotations` | attempt+question | private Storage ID, no public URL |
| `regrade_requests` | `attempt_id`, `question_id`, `message`, `status`, `reply`, `created_at` | attempt+status | server verifies attempt owner/class teacher |
| `notifications` | `user_id`, `kind`, `data`, `read_at`, `created_at` | user+created_at+read_at | only own user can read |
| `settings` | `key`, `value`, `visibility` | unique key | secret config never stored here in client-readable form |
| `audit_log` | `actor_id`, `action`, `target`, `data_redacted`, `request_id`, `at` | at; actor+at; action+at | append-only API; no client mutation |
| `game_sessions` | `assignment_id`, `student_id`, `mode`, `state`, `score`, `started_at`, `finished_at` | student+assignment | practice only, separate from grading |

## Column/index rules

- Appwrite table column max lengths/types can vary by plan/version; inspect Console schema capabilities before mapping `TEXT`/large `JSON` from SQLite.
- Long `content`, `snapshot`, `answers`, `events`, `criteria` should use supported large text/JSON-compatible columns within plan limits. Avoid overusing JSON blobs for query fields.
- Appwrite unique indexes must reflect intended uniqueness and handle soft-deletes explicitly.
- Every foreign-key relation must be checked in Function/repository; if native relationship is used, verify deletion behavior and query cost.
- Use cursor pagination, not unbounded offset for large row sets.

## Data lifecycle

- Soft-delete normal business rows with `deleted_at` where retention/audit requires.
- Delete file objects after retention only via auditable Function/job.
- Never hard-delete audit data via client.
- Keep answer keys and internal grading fields in protected projection/server-only tables.
