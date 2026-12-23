import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import type { NextApiRequest, NextApiResponse } from 'next';
import sharp from 'sharp';

const PUBLIC_DIR = path.join(process.cwd(), 'public');
const CACHE_DIR = path.join(process.cwd(), '.cache', 'optimize');

function safeJoin(base: string, rel: string): string | null {
  const p = path.normalize(path.join(base, rel));
  if (p !== base && !p.startsWith(base + path.sep)) return null;
  return p;
}

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const srcRaw = Array.isArray(req.query.src) ? req.query.src[0] : req.query.src || '';
  const src = srcRaw.trim();
  const wRaw = Array.isArray(req.query.w) ? req.query.w[0] : req.query.w || '1024';
  const qRaw = Array.isArray(req.query.q) ? req.query.q[0] : req.query.q || '80';

  const w = Math.max(1, Math.min(7680, parseInt(wRaw, 10) || 1024));
  const q = Math.max(1, Math.min(100, parseInt(qRaw, 10) || 80));

  if (!/^\/(img|storage|upload|uploads|fonts)\//.test(src)) {
    return res.status(400).send('Bad src');
  }

  const input = safeJoin(PUBLIC_DIR, src.replace(/^\/+/, ''));
  if (!input || !fs.existsSync(input)) {
    return res.status(404).send('Not found');
  }

  const key = crypto.createHash('sha1').update(`${src}|${w}|${q}`).digest('hex');
  const out = path.join(CACHE_DIR, `${key}.webp`);

  try {
    if (!fs.existsSync(CACHE_DIR)) {
      fs.mkdirSync(CACHE_DIR, { recursive: true });
    }
    if (!fs.existsSync(out)) {
      await sharp(input, { failOn: 'none' })
        .rotate()
        .resize({ width: w, withoutEnlargement: true })
        .webp({ quality: q })
        .toFile(out);
    }
    const buf = fs.readFileSync(out);
    res.setHeader('Content-Type', 'image/webp');
    res.setHeader('Content-Length', buf.length);
    res.setHeader('Cache-Control', 'public, max-age=31536000, must-revalidate');
    return res.status(200).send(buf);
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    console.error('optimize error', src, message);
    return res.status(500).send('Image error');
  }
}
