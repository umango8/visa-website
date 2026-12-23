export function padZero(num: number | string, size = 2): string {
  return num.toString().padStart(size, '0');
}

export function stripHash(url: string): string {
  const idx = url.indexOf('#');
  return idx === -1 ? url : url.substring(0, idx);
}

export function stripQuery(url: string): string {
  const idx = url.indexOf('?');
  return idx === -1 ? url : url.substring(0, idx);
}

export function formatNumber(val: number | string): string {
  return val.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
}

export function formatPhoneHref(phone?: string): string {
  return `+7${String(phone || '').replace(/[^0-9]/g, '').replace(/^[78]/, '')}`;
}

export function isValidPhone(value?: string): boolean {
  const phoneRegex = /^\d{7,}$/;
  return phoneRegex.test(String(value || '').replace(/[\s()+\-.]|ext/gi, ''));
}

export function formatBlogDateHtml(timestampMs: number): string {
  const d = new Date(timestampMs);
  const day = d.getDate();
  const month = d.getMonth() + 1;
  const dd = day < 10 ? `0${day}` : `${day}`;
  const mm = month < 10 ? `0${month}` : `${month}`;
  return `<span class="text-xxxl">${dd}.</span> <span class="blog-month text-m">${mm}</span>`;
}
