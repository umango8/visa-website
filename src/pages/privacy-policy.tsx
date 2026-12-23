import React from 'react';
import type { GetStaticProps } from 'next';
import PageWrapper from '@/components/common/PageWrapper';
import PreloaderGate from '@/components/common/PreloaderGate';
import BackLink from '@/components/ui/BackLink';
import { PolicyPageAnimation } from '@/hooks/usePageAnimations';
import privacyPolicyData from '@/data/pages/privacyPolicy.json';
import type { SharedPageProps } from '@/types';

interface PolicyPageProps extends SharedPageProps {
  policyWysiwyg?: string;
}

export default function PrivacyPolicyPage({ breadcrumbs, policyWysiwyg = '' }: PolicyPageProps) {
  return (
    <PageWrapper breadcrumbs={breadcrumbs}>
      <PreloaderGate>
        <PolicyPageAnimation />
      </PreloaderGate>
      <div className="privacy-page wrapper js-page-content js-header-theme-trigger">
        <div className="contacts__back js-privacy-back">
          <BackLink />
        </div>
        <div className="privacy-content">
          <h1 className="h5 js-privacy-title">Privacy Policy</h1>
          <div
            className="privacy-text js-privacy-body"
            dangerouslySetInnerHTML={{ __html: policyWysiwyg }}
          />
        </div>
      </div>
    </PageWrapper>
  );
}

export const getStaticProps: GetStaticProps<PolicyPageProps> = async () => {
  return {
    props: privacyPolicyData as PolicyPageProps,
  };
};
