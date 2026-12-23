import Typograf from 'typograf';

let tpInstance: Typograf | null = null;

export function tp(text?: string | null): string {
  if (typeof text !== 'string' || !text) return '';
  if (!tpInstance) {
    tpInstance = new Typograf({ locale: ['ru', 'en-US'] });
  }
  return tpInstance.execute(text);
}
