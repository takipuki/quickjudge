import { redirect } from '@sveltejs/kit';
import db from '$lib/db';

export function load({ locals }) {
  if (!locals.user || !locals.user.is_admin) {
    throw redirect(303, '/dashboard');
  }

  const problems = db.prepare(`
    SELECT
      p.*,
      COUNT(tc.id) as test_count,
      COUNT(CASE WHEN tc.is_sample = 1 THEN 1 END) as sample_count
    FROM problems p
    LEFT JOIN test_cases tc ON p.id = tc.problem_id
    GROUP BY p.id
    ORDER BY p.created_at DESC
  `).all();

  return { problems };
}

export const actions = {
  default: async ({ request, locals }) => {
    if (!locals.user || !locals.user.is_admin) {
      throw redirect(303, '/dashboard');
    }

    const data = await request.formData();
    const title = data.get('title');
    const statement = data.get('statement');
    const time_limit = data.get('time_limit');
    const memory_limit = data.get('memory_limit');
    const testCount = parseInt(data.get('test_count'));

    const result = db.prepare(
      'INSERT INTO problems (title, statement, time_limit, memory_limit) VALUES (?, ?, ?, ?)'
    ).run(title, statement, time_limit, memory_limit);

    const problemId = result.lastInsertRowid;

    // Insert test cases
    const insertStmt = db.prepare(
      'INSERT INTO test_cases (problem_id, input, output, is_sample) VALUES (?, ?, ?, ?)'
    );

    for (let i = 0; i < testCount; i++) {
      const input = data.get(`test_input_${i}`);
      const output = data.get(`test_output_${i}`);
      const isSample = data.get(`test_sample_${i}`) === 'on' ? 1 : 0;

      if (input && output) {
        insertStmt.run(problemId, input, output, isSample);
      }
    }

    return { success: true };
  }
};

