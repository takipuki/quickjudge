import { fail, redirect } from '@sveltejs/kit';
import { createUser } from '$lib/auth';

export const actions = {
  default: async ({ request }) => {
    const data = await request.formData();
    const username = data.get('username');
    const password = data.get('password');
    const confirm = data.get('confirm');

    if (password !== confirm) {
      return fail(400, { error: 'Passwords do not match' });
    }

    try {
      createUser(username, password);
    } catch (e) {
      return fail(400, { error: 'Username already exists' });
    }

    throw redirect(303, '/login');
  }
};

