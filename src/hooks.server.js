import { getUser } from '$lib/auth';

export async function handle({ event, resolve }) {
  const session = event.cookies.get('session');
  
  if (session) {
    try {
      const userId = parseInt(session);
      event.locals.user = getUser(userId);
    } catch (e) {
      event.cookies.delete('session', { path: '/' });
    }
  }
  
  return resolve(event);
}

