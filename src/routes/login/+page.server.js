import { fail, redirect } from '@sveltejs/kit';
import { verifyUser } from '$lib/auth';

export const actions = {
  default: async ({ request, cookies }) => {
    const data = await request.formData();
    const username = data.get('username');
    const password = data.get('password');
    
    const user = verifyUser(username, password);
    
    if (!user) {
      return fail(400, { error: 'Invalid credentials' });
    }
    
    cookies.set('session', user.id.toString(), {
      path: '/',
      httpOnly: true,
      sameSite: 'strict',
      maxAge: 60 * 60 * 24 * 7
    });
    
    throw redirect(303, '/dashboard');
  }
};

