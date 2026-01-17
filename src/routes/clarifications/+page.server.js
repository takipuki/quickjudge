import { redirect, fail } from '@sveltejs/kit';
import db from '$lib/db';

export function load({ locals }) {
  if (!locals.user) {
    throw redirect(303, '/login');
  }

  const clarifications = db.prepare(`
    SELECT c.*, u.username, p.title as problem_title
    FROM clarifications c
    JOIN users u ON c.user_id = u.id
    LEFT JOIN problems p ON c.problem_id = p.id
    ORDER BY c.created_at DESC
  `).all();

  let problems;
  if (locals.user.is_admin) {
    problems = db.prepare('SELECT id, title FROM problems ORDER BY title').all();
  } else {
    const now = new Date().toISOString();
    problems = db.prepare(`
      SELECT DISTINCT p.id, p.title
      FROM problems p
      JOIN contest_problems cp ON p.id = cp.problem_id
      JOIN contests c ON cp.contest_id = c.id
      WHERE c.start_time <= ? AND c.end_time >= ?
      ORDER BY p.title
    `).all(now, now);
  }

  return { clarifications, problems };
}

export const actions = {
  ask: async ({ request, locals }) => {
    if (!locals.user) {
      throw redirect(303, '/login');
    }

    const data = await request.formData();
    const problem_id = data.get('problem_id') || null;
    const question = data.get('question');

    db.prepare(
      'INSERT INTO clarifications (user_id, problem_id, question) VALUES (?, ?, ?)'
    ).run(locals.user.id, problem_id, question);

    return { success: true };
  },

  answer: async ({ request, locals }) => {
    if (!locals.user || !locals.user.is_admin) {
      throw redirect(303, '/dashboard');
    }

    const data = await request.formData();
    const clarification_id = data.get('clarification_id');
    const answer = data.get('answer');

    db.prepare(
      'UPDATE clarifications SET answer = ? WHERE id = ?'
    ).run(answer, clarification_id);

    return { success: true };
  }
};

