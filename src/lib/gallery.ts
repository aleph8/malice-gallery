import { getCollection } from 'astro:content';

export async function artworks() {
  const entries = await getCollection('obras');
  return entries.sort((a, b) => a.data.order - b.data.order);
}

export function href(path = '') {
  return `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${path.replace(/^\//, '')}`;
}

export function artworkHref(id: string) {
  return href(`obras/${encodeURIComponent(id)}/`);
}

export function artworkImageHref(id: string) {
  return `${artworkHref(id)}imagen/`;
}
