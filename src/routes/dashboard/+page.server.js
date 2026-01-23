import { redirect } from '@sveltejs/kit';
import db from '$lib/db';

export function load({ locals }) {
  if (!locals.user) {
    throw redirect(303, '/login');
  }

  const now = new Date().toLocaleString('sv').replace(' ', 'T');
  console.log(now);

  const activeContest = db.prepare('SELECT * FROM contests WHERE start_time <= ? AND end_time >= ?').get(now, now);
  const upcomingContest = db.prepare('SELECT * FROM contests WHERE start_time > ? ORDER BY start_time LIMIT 1').get(now);
  const allContests = db.prepare('SELECT * FROM contests ORDER BY start_time DESC').all();

  let countdown = null;
  if (upcomingContest) {
    const diff = new Date(upcomingContest.start_time) - new Date();
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    countdown = `${days}d ${hours}h ${minutes}m`;
  }

  const submissions = db.prepare('SELECT COUNT(*) as count FROM submissions WHERE user_id = ?').get(locals.user.id).count;
  const accepted = db.prepare("SELECT COUNT(*) as count FROM submissions WHERE user_id = ? AND status = 'accepted'").get(locals.user.id).count;
  const solved = db.prepare("SELECT COUNT(DISTINCT problem_id) as count FROM submissions WHERE user_id = ? AND status = 'accepted'").get(locals.user.id).count;

  return {
    activeContest,
    upcomingContest,
    allContests,
    countdown,
    stats: { submissions, accepted, solved }
  };
}

