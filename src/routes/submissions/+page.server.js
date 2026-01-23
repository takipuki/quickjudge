import { redirect } from '@sveltejs/kit';
import db from '$lib/db';

export function load({ locals }) {
  if (!locals.user) {
    throw redirect(303, '/login');
  }

  let submissions = [];

  if (locals.user.is_admin) {
    submissions = db.prepare(`
      SELECT s.*, u.username, p.title as problem_title
      FROM submissions s
      JOIN problems p ON s.problem_id = p.id
      JOIN users u ON s.user_id = u.id
      ORDER BY s.submitted_at DESC
    `).all();
  } else {
    submissions = db.prepare(`
      SELECT s.*, p.title as problem_title
      FROM submissions s
      JOIN problems p ON s.problem_id = p.id
      WHERE s.user_id = ?
      ORDER BY s.submitted_at DESC
    `).all(locals.user.id);
  }

  return { submissions };
}

