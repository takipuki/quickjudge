import bcrypt from 'bcrypt';
import db from '$lib/db';

export function createUser(username, password) {
  const hash = bcrypt.hashSync(password, 10);
  return db.prepare('INSERT INTO users (username, password) VALUES (?, ?)').run(username, hash);
}

export function verifyUser(username, password) {
  const user = db.prepare('SELECT * FROM users WHERE username = ?').get(username);
  if (!user) return null;
  
  const valid = bcrypt.compareSync(password, user.password);
  if (!valid) return null;
  
  return { id: user.id, username: user.username, is_admin: user.is_admin };
}

export function getUser(id) {
  return db.prepare('SELECT id, username, is_admin FROM users WHERE id = ?').get(id);
}

