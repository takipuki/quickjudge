import { redirect, fail } from '@sveltejs/kit';
import db from '$lib/db';
import { renderKatex } from '$lib/katex';

export function load({ locals, params }) {
  if (!locals.user) {
    throw redirect(303, '/login');
  }

  const problem = db.prepare('SELECT * FROM problems WHERE id = ?').get(params.id);

  if (!problem) {
    throw redirect(303, '/dashboard');
  }

  problem.statement = renderKatex(problem.statement);

  const sampleCases = db.prepare('SELECT input, output FROM test_cases WHERE problem_id = ? AND is_sample = 1').all(params.id);

  return { problem, sampleCases };
}

export const actions = {
  default: async ({ request, locals, params }) => {
    if (!locals.user) {
      throw redirect(303, '/login');
    }

    const data = await request.formData();
    const file = data.get('file');

    if (!file || file.size === 0) {
      return fail(400, { error: 'Please select a file' });
    }

    const code = await file.text();
    const lang = file.name.split('.').slice(-1)[0];

    const result = db.prepare(
      'INSERT INTO submissions (user_id, problem_id, code, lang, status) VALUES (?, ?, ?, ?, ?)'
    ).run(locals.user.id, params.id, code, lang, 'pending');

    // Simulate judging
    // setTimeout(() => {
    //   const statuses = ['accepted', 'wrong_answer', 'time_limit'];
    //   const status = statuses[Math.floor(Math.random() * statuses.length)];
    //
    //   db.prepare('UPDATE submissions SET status = ? WHERE id = ?')
    //     .run(status, result.lastInsertRowid);
    // }, 2000);

    return { success: true, submissionId: result.lastInsertRowid };
  }
};

