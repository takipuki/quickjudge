import Database from 'better-sqlite3';
import { writeFileSync } from 'fs';
import { spawn, spawnSync } from 'child_process';

const db = new Database('quickjudge.db');
db.exec(`PRAGMA journal_mode=WAL`);

const get_queue = db.prepare(`
  SELECT * FROM submissions
  WHERE status = 'pending'
  ORDER BY submitted_at
`);
const set_status = db.prepare(`
  UPDATE submissions
  SET status = ?
  WHERE id = ?
`);
const get_cases = db.prepare(`
  SELECT * FROM test_cases
  WHERE problem_id = ?
`);
const get_time_limit = db.prepare(`
  SELECT time_limit FROM problems
  WHERE id = ?
`);

while (true) {
	const subs = get_queue.all();

SUB:
  for (const s of subs) {
    const { time_limit } = get_time_limit.get(s.problem_id);

    let p = null;
    if (s.lang === 'cpp') {
      writeFileSync('tmp.cpp', s.code);
      p = spawnSync('g++', ['tmp.cpp', '-O2', '-o', 'main.exe'])
    } else if (s.lang === 'c') {
      writeFileSync('tmp.c', s.code);
      p = spawnSync('gcc', ['tmp.c', '-O2', '-o', 'main.exe'])
    } else {
      set_status.run('unsupported', s.id);
      continue SUB;
    }
    if (p.status != 0) {
      set_status.run('compilation_error', s.id);
      continue SUB;
    }

    const cases = get_cases.all(s.problem_id);
    for (const c of cases) {
      p = spawnSync('./main.exe', { input: c.input, timeout: time_limit });
      if (p.status != 0) {
        set_status.run((p.status == null ? 'time_limit' : 'runtime_error'), s.id);
        continue SUB;
      }

      writeFileSync('out.txt', p.stdout.toString());
      p = spawnSync('diff', ['out.txt', '-', '-bZ'], { input: c.output });
      if (p.status != '0') {
        set_status.run('wrong_answer', s.id);
        continue SUB;
      }
    }

    set_status.run('accepted', s.id);
  }

	await new Promise(resolve => setTimeout(resolve, 500));
}
