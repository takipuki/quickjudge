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

  // Get problems for each contest
  const contestProblems = {};
  for (const contest of contests) {
    const problems = db.prepare('SELECT problem_id FROM contest_problems WHERE contest_id = ?').all(contest.id);
    contestProblems[contest.id] = problems.map(p => p.problem_id);
  }

  return { contests, allProblems, contestProblems };
}

export const actions = {
  create: async ({ request, locals }) => {
    if (!locals.user || !locals.user.is_admin) {
      throw redirect(303, '/dashboard');
    }

    const data = await request.formData();
    const name = data.get('name');
    const start_time = data.get('start_time');
    const end_time = data.get('end_time');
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
  },

  update: async ({ request, locals }) => {
    if (!locals.user || !locals.user.is_admin) {
      throw redirect(303, '/dashboard');
    }

    const data = await request.formData();
    const contest_id = data.get('contest_id');
    const name = data.get('name');
    const start_time = data.get('start_time');
    const end_time = data.get('end_time');
    const problems = data.getAll('problems');

    db.prepare(
      'UPDATE contests SET name = ?, start_time = ?, end_time = ? WHERE id = ?'
    ).run(name, start_time, end_time, contest_id);

    // Delete existing problem associations
    db.prepare('DELETE FROM contest_problems WHERE contest_id = ?').run(contest_id);

    // Insert new problem associations
    const insertStmt = db.prepare('INSERT INTO contest_problems (contest_id, problem_id) VALUES (?, ?)');
    for (const problemId of problems) {
      insertStmt.run(contest_id, problemId);
    }

    return { success: true };
  },

  delete: async ({ request, locals }) => {
    if (!locals.user || !locals.user.is_admin) {
      throw redirect(303, '/dashboard');
    }

    const data = await request.formData();
    const contest_id = data.get('contest_id');

    // Delete contest problems first (foreign key constraint)
    db.prepare('DELETE FROM contest_problems WHERE contest_id = ?').run(contest_id);

    // Delete the contest
    db.prepare('DELETE FROM contests WHERE id = ?').run(contest_id);

    return { success: true };
  }
};
