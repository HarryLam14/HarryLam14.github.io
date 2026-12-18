import { getCollection } from 'astro:content';

export async function getBlogPosts() {
  return (await getCollection('blog')).sort(
    (a, b) =>
      b.data.date.localeCompare(a.data.date) || a.id.localeCompare(b.id),
  );
}
