import { getLinksByCategory, addLink, updateLink, deleteLink, reorderLinks } from '../../db-helpers.js';

export const prerender = false;

export async function GET(context) {
  const url = new URL(context.request.url);
  const categoryId = url.searchParams.get('categoryId');
  const links = await getLinksByCategory(categoryId);
  return new Response(JSON.stringify(links), {
    headers: { 'Content-Type': 'application/json' },
  });
}

export async function POST(context) {
  const body = await context.request.json();
  await addLink(body);
  return new Response(JSON.stringify({ success: true }));
}

export async function PUT(context) {
  const body = await context.request.json();
  await updateLink(body);
  return new Response(JSON.stringify({ success: true }));
}

export async function DELETE(context) {
  const { id } = await context.request.json();
  await deleteLink(id);
  return new Response(JSON.stringify({ success: true }));
}

export async function PATCH(context) {
  const body = await context.request.json();
  if (Array.isArray(body)) {
    await reorderLinks(body);
  }
  return new Response(JSON.stringify({ success: true }));
}
