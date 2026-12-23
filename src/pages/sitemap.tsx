import React from 'react';
import type { GetStaticProps } from 'next';
import PageWrapper from '@/components/common/PageWrapper';
import AppLink from '@/components/ui/AppLink';
import sitemapData from '@/data/pages/sitemap.json';
import type { SharedPageProps } from '@/types';

export default function SitemapPage({ serviceTypes = [] }: SharedPageProps) {
  return (
    <PageWrapper>
      <div className="wrapper">
        <ul className="list-unstyled">
          <li className="text-xxxl">
            <AppLink href="/">Home</AppLink>
          </li>
          {serviceTypes.map((st, idx) => (
            <li key={idx} className="text-l">
              <AppLink href={`/services/${st.slug}`}>{st.name}</AppLink>
            </li>
          ))}
          <li className="text-xxxl">
            <AppLink href="/about">About</AppLink>
          </li>
          <li className="text-xxxl">
            <AppLink href="/blog">Blog</AppLink>
          </li>
          <li className="text-xxxl">
            <AppLink href="/additional-services">Additional Services</AppLink>
          </li>
          <li className="text-xxxl">
            <AppLink href="/contacts">Contacts</AppLink>
          </li>
          <li className="text-xxxl">
            <AppLink href="/privacy-policy">Privacy Policy</AppLink>
          </li>
        </ul>
      </div>
    </PageWrapper>
  );
}

export const getStaticProps: GetStaticProps<SharedPageProps> = async () => {
  return {
    props: sitemapData as SharedPageProps,
  };
};
