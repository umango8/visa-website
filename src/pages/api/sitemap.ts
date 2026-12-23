import fs from 'fs';
import path from 'path';
import type { NextApiRequest, NextApiResponse } from 'next';

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  const host = req.headers.host || 'localhost:3000';
  const xmlPath = path.join(process.cwd(), 'src', 'data', 'sitemap.xml');
  if (!fs.existsSync(xmlPath)) {
    return res.status(404).send('Not found');
  }
  const xml = fs
    .readFileSync(xmlPath, 'utf8')
    .replaceAll('https://visacenter.chipsa.design', `http://${host}`);
  res.setHeader('Content-Type', 'application/xml; charset=utf-8');
  res.setHeader('Cache-Control', 'no-cache');
  return res.status(200).send(xml);
}
