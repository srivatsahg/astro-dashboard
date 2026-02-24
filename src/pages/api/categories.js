import { getCategories, addCategory, deleteCategory } from '../../../db-helpers.js';

export async function get(context) {
  const categories = await getCategories();
  return new Response(JSON.stringify(categories), {
    headers: { 'Content-Type': 'application/json' },
  });
}

export async function post(context) {
  const body = await context.request.json();
  await addCategory(body.name);
  return new Response(JSON.stringify({ success: true }));
}

export async function del(context) {
  const { id } = await context.request.json();
  await deleteCategory(id);
  return new Response(JSON.stringify({ success: true }));
}
