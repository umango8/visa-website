import React from 'react';
import type { GetStaticProps } from 'next';
import ErrorPageView from '@/components/common/ErrorPageView';
import notFoundData from '@/data/pages/notFound.json';
import type { SharedPageProps } from '@/types';

export default function Custom404() {
  return <ErrorPageView errorNumber={404} text="Oops, something went wrong" />;
}

export const getStaticProps: GetStaticProps<SharedPageProps> = async () => {
  return {
    props: notFoundData as SharedPageProps,
  };
};
