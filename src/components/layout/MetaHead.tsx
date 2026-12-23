import React from 'react';
import Head from 'next/head';
import { useRouter } from 'next/router';
import type { SiteMeta } from '@/types';

export default function MetaHead({ meta }: { meta?: SiteMeta }) {
  const router = useRouter();
  if (!meta) return null;

  let title = meta.title ? `${meta.title} — ${meta.baseTitle}` : meta.baseTitle;
  let description = meta.description;

  if (meta.title === 'Home') {
    title = 'Visa center | Urgent processing';
    description =
      '✅ Official visa center GlobalPath Visa Center! You can make an appointment at a trusted visa service center to apply for and receive a visa urgently at a good price. ✔️ Individual approach to each client ✔️ Maximum comfort and saving your time ✔️ Adequate cost ✔️ Near Mayakovskaya metro station ✔️ Receipt is guaranteed, even if you have previously received a refusal! Make an appointment and submit documents to the visa center: ☎️ +995 568 921 544.';
  }

  const host = process.env.NEXT_PUBLIC_HOST || '';
  const path = router.asPath?.split('?')[0] || '/';

  return (
    <Head>
      <meta charSet="utf-8" />
      <title>{title}</title>
      {description && <meta name="description" content={description} />}
      <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1" />
      {host && <meta property="og:url" content={host + (path === '/' ? '' : path)} />}
      <meta property="og:locale" content="ru" />
      <meta property="og:type" content="website" />
      <meta property="og:title" content={meta.opengraph_title || title} />
      {(meta.opengraph_description || description) && (
        <meta property="og:description" content={meta.opengraph_description || description} />
      )}
      {meta.ogImage && <meta property="og:image" content={meta.ogImage} />}
      <meta name="twitter:card" content="summary" />
      {meta.ogImage && <meta name="twitter:image" content={meta.ogImage} />}
      <meta name="twitter:title" content={meta.twitter_title || title} />
      {(meta.twitter_description || description) && (
        <meta name="twitter:description" content={meta.twitter_description || description} />
      )}
      {meta.keywords && <meta name="keywords" content={meta.keywords} />}
      <meta name="yandex-verification" content="54fd3dd7df7e70f2" />
      <meta name="google-site-verification" content="KBVwN4frVYuik2z1HmKDg7dSfJ0Y8Ak6nUcVgVGIBn8" />
      <link rel="shortcut icon" href="/img/favicons/favicon.ico" />
      <link rel="apple-touch-icon" sizes="180x180" href="/img/favicons/apple-touch-icon.png" />
      <link rel="icon" type="image/png" sizes="256x256" href="/img/favicons/android-chrome-256x256.png" />
      <link rel="icon" type="image/png" sizes="192x192" href="/img/favicons/android-chrome-192x192.png" />
      <link rel="icon" type="image/png" sizes="32x32" href="/img/favicons/favicon_32x32.png" />
      <link rel="icon" type="image/png" sizes="16x16" href="/img/favicons/favicon_16x16.png" />
      <link
        rel="preload"
        href="/fonts/PPNeueMontreal-Medium.woff2"
        as="font"
        type="font/woff2"
        crossOrigin="anonymous"
      />
    </Head>
  );
}
