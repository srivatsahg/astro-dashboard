import { getCategories, addCategory, deleteCategory, updateCategory, reorderCategories } from '../../db-helpers.js';

export const prerender = false;

export async function GET(context) {
  const url = new URL(context.request.url);
  const panel = url.searchParams.get('panel') || 'Work';
  const categories = await getCategories(panel);
  return new Response(JSON.stringify(categories), {
    headers: { 'Content-Type': 'application/json' },
  });
}

export async function POST(context) {
  const body = await context.request.json();
  await addCategory(body.name, body.panel || 'Work');
  return new Response(JSON.stringify({ success: true }));
}

export async function DELETE(context) {
  const body = await context.request.json();
  await deleteCategory(body.id);
  return new Response(JSON.stringify({ success: true }));
}

export async function PUT(context) {
  const body = await context.request.json();
  await updateCategory(body.id, body.name);
  return new Response(JSON.stringify({ success: true }));
}

export async function PATCH(context) {
  const body = await context.request.json();
  if (Array.isArray(body)) {
    await reorderCategories(body);
  }
  return new Response(JSON.stringify({ success: true }));
}
