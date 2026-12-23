import { useCallback, useEffect, useState } from 'react';
import { parse, serialize, type CookieSerializeOptions } from 'cookie';

type CookieRecord = Record<string, any>;

function readCookieVal(val: unknown): unknown {
  if (typeof val !== 'string') return val;
  const raw = val.startsWith('j:') ? val.slice(2) : val;
  try {
    return JSON.parse(raw);
  } catch {
    return val;
  }
}

function getAllCookies(): CookieRecord {
  if (typeof document === 'undefined') return {};
  const parsed = parse(document.cookie || '');
  const out: CookieRecord = {};
  for (const [k, v] of Object.entries(parsed)) {
    out[k] = readCookieVal(v);
  }
  return out;
}

export function useCookies(names: string[] = []): [
  CookieRecord,
  (name: string, value: unknown, options?: CookieSerializeOptions) => void,
  (name: string, options?: CookieSerializeOptions) => void,
] {
  const [cookies, setCookies] = useState<CookieRecord>(() =>
    typeof document === 'undefined' ? {} : getAllCookies()
  );

  useEffect(() => {
    setCookies(getAllCookies());
  }, []);

  const setCookie = useCallback(
    (name: string, value: unknown, options: CookieSerializeOptions = { path: '/' }) => {
      const str = typeof value === 'string' ? value : JSON.stringify(value);
      if (typeof document !== 'undefined') {
        document.cookie = serialize(name, str, { path: '/', ...options });
      }
      setCookies((prev) => ({ ...prev, [name]: readCookieVal(str) }));
    },
    []
  );

  const removeCookie = useCallback(
    (name: string, options: CookieSerializeOptions = { path: '/' }) => {
      if (typeof document !== 'undefined') {
        document.cookie = serialize(name, '', {
          path: '/',
          ...options,
          expires: new Date(1970, 1, 1, 0, 0, 1),
          maxAge: 0,
        });
      }
      setCookies((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    },
    []
  );

  const key = names.join('|');
  useEffect(() => {
    if (!key) return;
    setCookies(getAllCookies());
  }, [key]);

  return [cookies, setCookie, removeCookie];
}
