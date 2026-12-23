import type { NextApiRequest, NextApiResponse } from 'next';
import apiDb from '@/data/api-db.json';

type ApiBucket = Record<string, unknown>;
const db = apiDb as Record<string, ApiBucket | undefined>;

function lookupDb(apiPath: string, queryObj: NextApiRequest['query']): unknown | null {
  const clean = apiPath.endsWith('/') ? apiPath.slice(0, -1) : apiPath;
  const bucket = db[clean];
  if (!bucket) return null;
  const sp = new URLSearchParams();
  Object.entries(queryObj || {}).forEach(([k, v]) => {
    if (k === 'path' || v === undefined || v === null || v === '') return;
    if (Array.isArray(v)) v.forEach((item) => sp.append(k, item));
    else sp.append(k, String(v));
  });
  const key = sp.toString() || 'default';
  if (bucket[key]) return bucket[key];
  // Try matching articles/services with relaxed filtering for interactive filters
  if (clean === '/v1/articles' && bucket.default) {
    return bucket.default;
  }
  if (clean === '/v1/services' && bucket.default) {
    return bucket.default;
  }
  return bucket.default || Object.values(bucket)[0] || null;
}

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  const parts = Array.isArray(req.query.path) ? req.query.path : [];
  const apiPath = `/${parts.join('/')}`;

  if (req.method === 'GET') {
    const data = lookupDb(apiPath, req.query);
    if (data) {
      res.setHeader('Cache-Control', 'no-cache');
      return res.status(200).json(data);
    }
  }

  if (apiPath.includes('order') || apiPath.includes('status') || apiPath.includes('check')) {
    const body = req.body as { order?: string } | undefined;
    const orderId = parts[parts.length - 1] || body?.order || req.query?.id || '';
    res.setHeader('Cache-Control', 'no-cache');
    return res.status(200).json({
      status: true,
      success: true,
      message: 'Application accepted',
      data: { status: 'In processing', order: orderId },
    });
  }

  res.setHeader('Cache-Control', 'no-cache');
  return res.status(200).json({ status: true, success: true, message: 'OK' });
}
