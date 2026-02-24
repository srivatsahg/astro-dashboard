import db from '../db.js';

export async function getCategories() {
  return db.prepare('SELECT * FROM categories ORDER BY name').all();
}

export async function addCategory(name) {
  return db.prepare('INSERT INTO categories (name) VALUES (?)').run(name);
}

export async function deleteCategory(id) {
  return db.prepare('DELETE FROM categories WHERE id = ?').run(id);
}

export async function getLinksByCategory(categoryId) {
  return db.prepare('SELECT * FROM links WHERE category_id = ? ORDER BY name').all(categoryId);
}

export async function addLink({ name, url, category_id }) {
  return db.prepare('INSERT INTO links (name, url, category_id) VALUES (?, ?, ?)').run(name, url, category_id);
}

export async function updateLink({ id, name, url, category_id }) {
  return db.prepare('UPDATE links SET name = ?, url = ?, category_id = ? WHERE id = ?').run(name, url, category_id, id);
}

export async function deleteLink(id) {
  return db.prepare('DELETE FROM links WHERE id = ?').run(id);
}
