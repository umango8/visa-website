declare module 'typograf' {
  interface TypografOptions {
    locale: string[];
    htmlEntity?: { type?: 'default' | 'name' | 'digit' };
    live?: boolean;
  }
  export default class Typograf {
    constructor(options: TypografOptions);
    execute(text: string): string;
  }
}
