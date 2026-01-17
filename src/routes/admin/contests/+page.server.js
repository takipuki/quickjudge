import { redirect, fail } from '@sveltejs/kit';
import db from '$lib/db';

export function load({ locals }) {
  if (!locals.user || !locals.user.is_admin) {
    throw redirect(303, '/dashboard');
  }

  const contests = db.prepare(`
    SELECT c.*, COUNT(cp.problem_id) as problem_count
    FROM contests c
    LEFT JOIN contest_problems cp ON c.id = cp.contest_id
    GROUP BY c.id
    ORDER BY c.created_at DESC
  `).all();

  const allProblems = db.prepare('SELECT id, title FROM problems ORDER BY title').all();

  return { contests, allProblems };
}

export const actions = {
  default: async ({ request, locals }) => {
    if (!locals.user || !locals.user.is_admin) {
      throw redirect(303, '/dashboard');
    }

    const data = await request.formData();
    const name = data.get('name');
    const start_time = new Date(data.get('start_time')).toISOString();
    const end_time = new Date(data.get('end_time')).toISOString();
    const problems = data.getAll('problems');

    const result = db.prepare(
      'INSERT INTO contests (name, start_time, end_time) VALUES (?, ?, ?)'
    ).run(name, start_time, end_time);

    const contestId = result.lastInsertRowid;

    const insertStmt = db.prepare('INSERT INTO contest_problems (contest_id, problem_id) VALUES (?, ?)');
    for (const problemId of problems) {
      insertStmt.run(contestId, problemId);
    }

    return { success: true };
  }
};

