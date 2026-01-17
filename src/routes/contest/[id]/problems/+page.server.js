import { redirect } from '@sveltejs/kit';
import db from '$lib/db';

export function load({ locals, params }) {
  if (!locals.user) {
    throw redirect(303, '/login');
  }
  
  const contest = db.prepare('SELECT * FROM contests WHERE id = ?').get(params.id);
  
  if (!contest) {
    throw redirect(303, '/dashboard');
  }
  
  const problems = db.prepare(`
    SELECT p.*, 
      EXISTS(
        SELECT 1 FROM submissions s 
        WHERE s.problem_id = p.id 
        AND s.user_id = ? 
        AND s.status = 'accepted'
      ) as is_solved
    FROM problems p
    JOIN contest_problems cp ON p.id = cp.problem_id
    WHERE cp.contest_id = ?
    ORDER BY p.title
  `).all(locals.user.id, params.id);
  
  return { contest, problems };
}

