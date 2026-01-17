import { redirect } from '@sveltejs/kit';
import db from '$lib/db';

export function load({ locals }) {
  if (!locals.user) {
    throw redirect(303, '/login');
  }

  const leaderboard = db.prepare(`
    SELECT
      u.id,
      u.username,
      COUNT(DISTINCT CASE WHEN s.status = 'accepted' THEN s.problem_id END) as solved,
      COUNT(s.id) as submissions
    FROM users u
    LEFT JOIN submissions s ON u.id = s.user_id
    WHERE u.is_admin = 0
    GROUP BY u.id, u.username
    ORDER BY solved DESC, submissions ASC
  `).all();

  const leaderboardWithCurrent = leaderboard.map(entry => ({
    ...entry,
    is_current: entry.id === locals.user.id
  }));

  return { leaderboard: leaderboardWithCurrent };
}

