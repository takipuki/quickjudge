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

  // Get test cases for each problem
  const problemTestCases = {};
  for (const problem of problems) {
    const testCases = db.prepare('SELECT input, output, is_sample FROM test_cases WHERE problem_id = ?').all(problem.id);
    problemTestCases[problem.id] = testCases.map(tc => ({
      input: tc.input,
      output: tc.output,
      isSample: tc.is_sample === 1
    }));
  }

  return { problems, problemTestCases };
}

export const actions = {
  create: async ({ request, locals }) => {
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
  },

  update: async ({ request, locals }) => {
    if (!locals.user || !locals.user.is_admin) {
      throw redirect(303, '/dashboard');
    }

    const data = await request.formData();
    const problem_id = data.get('problem_id');
    const title = data.get('title');
    const statement = data.get('statement');
    const time_limit = data.get('time_limit');
    const memory_limit = data.get('memory_limit');
    const testCount = parseInt(data.get('test_count'));

    db.prepare(
      'UPDATE problems SET title = ?, statement = ?, time_limit = ?, memory_limit = ? WHERE id = ?'
    ).run(title, statement, time_limit, memory_limit, problem_id);

    // Delete existing test cases
    db.prepare('DELETE FROM test_cases WHERE problem_id = ?').run(problem_id);

    // Insert new test cases
    const insertStmt = db.prepare(
      'INSERT INTO test_cases (problem_id, input, output, is_sample) VALUES (?, ?, ?, ?)'
    );

    for (let i = 0; i < testCount; i++) {
      const input = data.get(`test_input_${i}`);
      const output = data.get(`test_output_${i}`);
      const isSample = data.get(`test_sample_${i}`) === 'on' ? 1 : 0;

      if (input && output) {
        insertStmt.run(problem_id, input, output, isSample);
      }
    }

    return { success: true };
  },

  delete: async ({ request, locals }) => {
    if (!locals.user || !locals.user.is_admin) {
      throw redirect(303, '/dashboard');
    }

    const data = await request.formData();
    const problem_id = data.get('problem_id');

    // Delete test cases first
    db.prepare('DELETE FROM test_cases WHERE problem_id = ?').run(problem_id);

    // Delete contest associations
    db.prepare('DELETE FROM contest_problems WHERE problem_id = ?').run(problem_id);

    // Delete submissions (optional - or you might want to keep them)
    db.prepare('DELETE FROM submissions WHERE problem_id = ?').run(problem_id);

    // Delete the problem
    db.prepare('DELETE FROM problems WHERE id = ?').run(problem_id);

    return { success: true };
  }
};
