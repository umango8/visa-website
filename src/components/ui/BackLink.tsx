import React from 'react';
import { useRouter } from 'next/router';
import { ArrowSmallIcon } from '@/components/icons';

export default function BackLink() {
  const router = useRouter();
  return (
    <button type="button" className="link-back text-s" onClick={() => router.back()}>
      <span className="link-back__arrow">
        <ArrowSmallIcon />
      </span>
      <span className="link-back__text">Back</span>
    </button>
  );
}
