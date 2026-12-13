-- SQLite reference/test schema. Appwrite Auth owns credentials and sessions.
-- Thời gian: epoch ms UTC. Điểm: số nguyên x100. `users.id` = Appwrite Auth User ID.
PRAGMA foreign_keys = ON;

CREATE TABLE subjects (
  id TEXT PRIMARY KEY, name TEXT NOT NULL UNIQUE, exam_template TEXT NOT NULL DEFAULT '{}', active INTEGER NOT NULL DEFAULT 1
);
CREATE TABLE users (
  id TEXT PRIMARY KEY, -- same ID as Appwrite Auth User ID; never a password/session token
  role TEXT NOT NULL CHECK (role IN ('admin','head','teacher','student')),
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending','active','locked')),
  username TEXT UNIQUE, full_name TEXT NOT NULL,
  must_change INTEGER NOT NULL DEFAULT 0,
  plain_font INTEGER NOT NULL DEFAULT 0,          -- tắt xáo mã (hỗ trợ tiếp cận)
  created_at INTEGER NOT NULL, deleted_at INTEGER
);
CREATE TABLE teacher_subjects (
  user_id TEXT NOT NULL REFERENCES users(id),
  subject_id TEXT NOT NULL REFERENCES subjects(id),
  is_head INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (user_id, subject_id)
);
CREATE TABLE classes (
  id TEXT PRIMARY KEY, teacher_id TEXT NOT NULL REFERENCES users(id),
  subject_id TEXT NOT NULL REFERENCES subjects(id),
  name TEXT NOT NULL, grade INTEGER, school_year TEXT NOT NULL,
  join_code_hash TEXT UNIQUE, archived INTEGER NOT NULL DEFAULT 0
);
CREATE INDEX classes_teacher ON classes(teacher_id);
CREATE TABLE class_members (
  class_id TEXT NOT NULL REFERENCES classes(id),
  student_id TEXT NOT NULL REFERENCES users(id),
  status TEXT NOT NULL DEFAULT 'active',
  PRIMARY KEY (class_id, student_id)
);
CREATE INDEX members_student ON class_members(student_id);

CREATE TABLE question_groups (
  id TEXT PRIMARY KEY, teacher_id TEXT NOT NULL REFERENCES users(id),
  passage TEXT NOT NULL, audio_file_id TEXT
);
CREATE TABLE questions (
  id TEXT PRIMARY KEY,
  teacher_id TEXT NOT NULL REFERENCES users(id),
  subject_id TEXT NOT NULL REFERENCES subjects(id),
  group_id TEXT REFERENCES question_groups(id),
  type TEXT NOT NULL CHECK (type IN ('mcq','tf4','short','essay','cloze','match','order')),
  grade INTEGER, topic TEXT, level INTEGER CHECK (level BETWEEN 1 AND 4),
  content TEXT NOT NULL, answer_key TEXT NOT NULL,
  visibility TEXT NOT NULL DEFAULT 'private'
    CHECK (visibility IN ('private','pending','shared','rejected')),
  content_hash TEXT, created_at INTEGER NOT NULL, deleted_at INTEGER
);
CREATE INDEX q_filter ON questions(teacher_id, subject_id, grade, topic, level);
CREATE INDEX q_shared ON questions(subject_id, visibility);

CREATE TABLE rubrics (
  id TEXT PRIMARY KEY, teacher_id TEXT NOT NULL REFERENCES users(id),
  subject_id TEXT NOT NULL REFERENCES subjects(id),
  title TEXT NOT NULL, criteria TEXT NOT NULL    -- [{name,max,levels:[{score,desc}]}]
);
CREATE TABLE exams (
  id TEXT PRIMARY KEY, teacher_id TEXT NOT NULL REFERENCES users(id),
  subject_id TEXT NOT NULL REFERENCES subjects(id),
  title TEXT NOT NULL, duration_min INTEGER, config TEXT NOT NULL DEFAULT '{}',
  created_at INTEGER NOT NULL, deleted_at INTEGER
);
CREATE TABLE exam_items (
  exam_id TEXT NOT NULL REFERENCES exams(id),
  position INTEGER NOT NULL, part INTEGER NOT NULL, points INTEGER NOT NULL,
  question_id TEXT NOT NULL REFERENCES questions(id),
  rubric_id TEXT REFERENCES rubrics(id),
  PRIMARY KEY (exam_id, position)
);
CREATE TABLE assignments (
  id TEXT PRIMARY KEY,
  exam_id TEXT NOT NULL REFERENCES exams(id),
  class_id TEXT NOT NULL REFERENCES classes(id),
  snapshot TEXT NOT NULL, snapshot_version INTEGER NOT NULL DEFAULT 1,
  variants TEXT NOT NULL, secret_hash TEXT NOT NULL,
  open_at INTEGER NOT NULL, close_at INTEGER NOT NULL, duration_min INTEGER,
  max_attempts INTEGER NOT NULL DEFAULT 1,
  score_policy TEXT NOT NULL DEFAULT 'highest' CHECK (score_policy IN ('highest','latest','first')),
  show_result TEXT NOT NULL DEFAULT 'after_close'
    CHECK (show_result IN ('never','score','after_submit','after_close')),
  security TEXT NOT NULL DEFAULT '{}',     -- {obfuscate,fullscreen,watermark}
  late_policy TEXT, access_code_hash TEXT, released_at INTEGER
);
CREATE INDEX a_class ON assignments(class_id, close_at);
CREATE TABLE overrides (
  assignment_id TEXT NOT NULL REFERENCES assignments(id),
  student_id TEXT NOT NULL REFERENCES users(id),
  close_at INTEGER, extra_min INTEGER NOT NULL DEFAULT 0,
  extra_attempts INTEGER NOT NULL DEFAULT 0,
  reason TEXT, created_by TEXT NOT NULL, created_at INTEGER NOT NULL,
  PRIMARY KEY (assignment_id, student_id)
);
CREATE TABLE extension_requests (
  id TEXT PRIMARY KEY, assignment_id TEXT NOT NULL, student_id TEXT NOT NULL,
  reason TEXT NOT NULL, status TEXT NOT NULL DEFAULT 'open', created_at INTEGER NOT NULL
);
CREATE TABLE attempts (
  id TEXT PRIMARY KEY,
  assignment_id TEXT NOT NULL REFERENCES assignments(id),
  student_id TEXT NOT NULL REFERENCES users(id),
  attempt_no INTEGER NOT NULL, variant_code TEXT NOT NULL, font_id TEXT,
  status TEXT NOT NULL CHECK (status IN ('in_progress','submitted','graded')),
  started_at INTEGER NOT NULL, deadline_at INTEGER NOT NULL, submitted_at INTEGER,
  answers TEXT NOT NULL DEFAULT '{}', seq INTEGER NOT NULL DEFAULT 0, device_token_hash TEXT,
  auto_score INTEGER, manual_score INTEGER, detail TEXT,
  events TEXT NOT NULL DEFAULT '[]',
  UNIQUE (assignment_id, student_id, attempt_no)
);
CREATE INDEX at_due ON attempts(deadline_at) WHERE status = 'in_progress';
CREATE INDEX at_student ON attempts(student_id);
CREATE TABLE attempt_files (
  id TEXT PRIMARY KEY, attempt_id TEXT NOT NULL REFERENCES attempts(id),
  question_id TEXT NOT NULL, storage_file_id TEXT NOT NULL, annotations TEXT
);
CREATE TABLE regrade_requests (
  id TEXT PRIMARY KEY, attempt_id TEXT NOT NULL REFERENCES attempts(id),
  question_id TEXT NOT NULL, message TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'open', reply TEXT, created_at INTEGER NOT NULL
);
CREATE TABLE notifications (
  id TEXT PRIMARY KEY, user_id TEXT NOT NULL REFERENCES users(id),
  kind TEXT NOT NULL, data TEXT NOT NULL, read_at INTEGER, created_at INTEGER NOT NULL
);
CREATE INDEX noti_user ON notifications(user_id, created_at);
CREATE TABLE settings (key TEXT PRIMARY KEY, value TEXT NOT NULL, visibility TEXT NOT NULL DEFAULT 'server');
CREATE TABLE audit_log (
  id INTEGER PRIMARY KEY, actor_id TEXT NOT NULL, action TEXT NOT NULL,
  target TEXT, data_redacted TEXT, request_id TEXT, at INTEGER NOT NULL
);
CREATE INDEX audit_at ON audit_log(at);

INSERT INTO subjects (id, name) VALUES
 ('toan','Toán'),('van','Ngữ văn'),('anh','Tiếng Anh'),('ly','Vật lí'),('hoa','Hóa học'),
 ('sinh','Sinh học'),('su','Lịch sử'),('dia','Địa lí'),('tin','Tin học'),
 ('ktpl','Giáo dục kinh tế và pháp luật'),('cn','Công nghệ');

-- Trò chơi luyện tập, không tính vào điểm thi
CREATE TABLE game_sessions (
  id TEXT PRIMARY KEY, assignment_id TEXT NOT NULL REFERENCES assignments(id),
  student_id TEXT NOT NULL REFERENCES users(id),
  mode TEXT NOT NULL CHECK (mode IN ('flashcard','memory','bomb','envelope')),
  state TEXT NOT NULL, score INTEGER NOT NULL DEFAULT 0,
  started_at INTEGER NOT NULL, finished_at INTEGER
);
CREATE INDEX game_student ON game_sessions(student_id, assignment_id);
