export interface ViewportSize {
  width: number;
  height: number;
}

export const viewport: ViewportSize = {
  width: typeof window !== 'undefined' ? window.innerWidth : 1920,
  height: typeof window !== 'undefined' ? window.innerHeight : 1080,
};

if (typeof window !== 'undefined') {
  window.addEventListener('resize', () => {
    viewport.width = window.innerWidth;
    viewport.height = window.innerHeight;
  });
}
