import axios from 'axios';
import apiDb from '@/data/api-db.json';
import type {
  AdditionalServiceItem,
  ArticleDetail,
  ArticlesResponse,
  OrderInfo,
  ReviewsResponse,
  ServicesResponse,
} from '@/types';

type ApiBucket = Record<string, unknown>;
const db = apiDb as Record<string, ApiBucket>;

const emptyArticlesFallback: { status: string; data: ArticlesResponse } = {
  status: 'success',
  data: {
    total: 0,
    items: [],
  },
};

export function lookupMockResponse(url: string, params?: Record<string, unknown>): unknown {
  const cleanUrl = url.endsWith('/') ? url.slice(0, -1) : url;
  const bucket = db[cleanUrl];
  if (!bucket) return null;

  const sp = new URLSearchParams();
  if (params && typeof params === 'object') {
    Object.entries(params).forEach(([k, v]) => {
      if (v === undefined || v === null || v === '') return;
      if (Array.isArray(v)) v.forEach((item) => sp.append(k, String(item)));
      else sp.append(k, String(v));
    });
  }
  const key = sp.toString() || 'default';
  return bucket[key] ?? null;
}

export const api = axios.create({
  baseURL: '/api',
  headers: { 'Cache-Control': 'no-cache' },
});

api.interceptors.request.use(
  (config) => {
    const controller = new AbortController();
    controller.abort();
    config.signal = controller.signal;
    return config;
  },
  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const url: string = error?.config?.url || '';
    const params: Record<string, unknown> | undefined = error?.config?.params;
    const data = lookupMockResponse(url, params);
    return Promise.resolve({ data });
  }
);

interface RequestOpts {
  params?: Record<string, unknown>;
  signal?: AbortSignal;
}

export function fetchArticles({ params, signal }: RequestOpts = {}): Promise<ArticlesResponse | undefined> {
  return api.get('/v1/articles', { params, signal }).then((res) => {
    const payload = (res.data || emptyArticlesFallback) as { data?: ArticlesResponse };
    return payload.data;
  });
}

export function fetchArticleBySlug(
  slug: string,
  { signal }: { signal?: AbortSignal } = {}
): Promise<ArticleDetail | undefined> {
  return api.get(`/v1/articles/${slug}`, { signal }).then((res) => res.data?.data as ArticleDetail | undefined);
}

export function fetchServices({ params, signal }: RequestOpts = {}): Promise<ServicesResponse | undefined> {
  return api.get('/v1/services', { params, signal }).then((res) => res.data?.data as ServicesResponse | undefined);
}

export function fetchAdditionalServiceBySlug(
  slug: string,
  { signal }: { signal?: AbortSignal } = {}
): Promise<AdditionalServiceItem | undefined> {
  return api
    .get(`/v1/additional_services/${slug}`, { signal })
    .then((res) => res.data?.data as AdditionalServiceItem | undefined);
}

export function fetchReviews({ params }: { params?: Record<string, unknown> } = {}): Promise<ReviewsResponse | undefined> {
  return api.get('/v1/reviews', { params }).then((res) => res.data?.data as ReviewsResponse | undefined);
}

export function fetchOrderStatus({
  id,
  phone,
}: {
  id: string | number;
  phone: string;
}): Promise<{ data?: OrderInfo } | null> {
  return api.get(`/v1/orders/${id}`, { params: { id, phone } }).then((res) => res.data);
}
