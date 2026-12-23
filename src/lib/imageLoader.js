export default function imageLoader({ src, width, quality }) {
  if (!src) return '';
  if (src.startsWith('http://') || src.startsWith('https://') || src.startsWith('data:')) {
    return src;
  }
  const cleanSrc = src.startsWith('/') ? src : `/${src}`;
  return `/nextapi/optimize?src=${encodeURIComponent(cleanSrc)}&w=${width}&q=${quality || 80}`;
}
