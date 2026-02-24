import { getLinksByCategory, addLink, updateLink, deleteLink } from '../../../db-helpers.js';

export async function get(context) {
  const url = new URL(context.request.url);
  const categoryId = url.searchParams.get('categoryId');
  const links = await getLinksByCategory(categoryId);
  return new Response(JSON.stringify(links), {
    headers: { 'Content-Type': 'application/json' },
  });
}

export async function post(context) {
  const body = await context.request.json();
  await addLink(body);
  return new Response(JSON.stringify({ success: true }));
}

export async function put(context) {
  const body = await context.request.json();
  await updateLink(body);
  return new Response(JSON.stringify({ success: true }));
}

export async function del(context) {
  const { id } = await context.request.json();
  await deleteLink(id);
  return new Response(JSON.stringify({ success: true }));
}
