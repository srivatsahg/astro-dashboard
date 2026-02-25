import db from './db.js';

export async function getCategories(panel = 'Work') {
  return db.prepare('SELECT * FROM categories WHERE panel = ? ORDER BY position ASC, name ASC').all(panel);
}

export async function addCategory(name, panel = 'Work') {
  return db.prepare('INSERT INTO categories (name, panel) VALUES (?, ?)').run(name, panel);
}

export async function deleteCategory(id) {
  return db.prepare('DELETE FROM categories WHERE id = ?').run(id);
}

export async function updateCategory(id, name) {
  return db.prepare('UPDATE categories SET name = ? WHERE id = ?').run(name, id);
}

export async function getLinksByCategory(categoryId) {
  return db.prepare('SELECT * FROM links WHERE category_id = ? ORDER BY position ASC, name ASC').all(categoryId);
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

export async function reorderCategories(categories) {
  const stmt = db.prepare('UPDATE categories SET position = ? WHERE id = ?');
  const transaction = db.transaction((cats) => {
    for (const cat of cats) stmt.run(cat.position, cat.id);
  });
  transaction(categories);
}

export async function reorderLinks(links) {
  const stmt = db.prepare('UPDATE links SET position = ?, category_id = ? WHERE id = ?');
  const transaction = db.transaction((lnks) => {
    for (const link of lnks) stmt.run(link.position, link.category_id, link.id);
  });
  transaction(links);
}
