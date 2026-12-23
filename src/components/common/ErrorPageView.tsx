import React from 'react';
import Image from 'next/image';
import { useRouter } from 'next/router';
import Button from '@/components/ui/Button';
import Responsive from '@/components/ui/Responsive';
import PreloaderGate from '@/components/common/PreloaderGate';
import { ErrorPageAnimation } from '@/hooks/usePageAnimations';

export interface ErrorPageViewProps {
  errorNumber: number;
  text: string;
}

export default function ErrorPageView({ errorNumber, text }: ErrorPageViewProps) {
  const router = useRouter();

  return (
    <>
      <PreloaderGate>
        <ErrorPageAnimation />
      </PreloaderGate>
      <div className="error-page-layout js-error-page-content">
        <div className="error-page-layout__inner text-m">
          <div className="error-page-layout__texts">
            <h1 className="error-page-layout__text error-page-layout__text--left text-m">
              Error {errorNumber}
            </h1>
            <div className="error-page-layout__text error-page-layout__text--center">
              <Button onClick={() => router.back()}>Back</Button>
            </div>
            <div className="error-page-layout__text error-page-layout__text--right">{text}</div>
          </div>
          <Responsive className="error-page-layout__pic">
            <Image
              src="/img/404.webp"
              alt=""
              className="error-page-layout__image"
              style={{ display: 'block', objectFit: 'cover', objectPosition: 'center' }}
              sizes="80vw"
              width={1538}
              height={600}
            />
          </Responsive>
        </div>
      </div>
    </>
  );
}
