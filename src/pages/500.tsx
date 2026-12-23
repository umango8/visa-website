import React from 'react';
import type { GetStaticProps } from 'next';
import ErrorPageView from '@/components/common/ErrorPageView';
import notFoundData from '@/data/pages/notFound.json';
import type { SharedPageProps } from '@/types';

export default function Custom500() {
  return <ErrorPageView errorNumber={500} text="Internal Server Error" />;
}

export const getStaticProps: GetStaticProps<SharedPageProps> = async () => {
  return {
    props: {
      ...(notFoundData as SharedPageProps),
      meta: {
        ...(notFoundData as SharedPageProps).meta,
        title: '500',
      },
    },
  };
};
