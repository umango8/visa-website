import React from 'react';
import { tp } from '@/lib/typograf';
import BackLink from '@/components/ui/BackLink';

export interface PageHeaderProps {
  count?: number | string;
  title?: string;
  description?: string;
}

export default function PageHeader({ count, title, description }: PageHeaderProps) {
  return (
    <div className="page-header">
      <div className="page-header__content">
        <div className="page-header__back js-services-back">
          <BackLink />
        </div>
        {title && (
          <div className="page-header__title-inner">
            <h1 className="page-header__title h3 js-services-title">{tp(title)}</h1>
          </div>
        )}
        {count && (
          <div className="page-header__right clip-inner">
            <div className="section-header__count js-services-count">
              <div className="text-s">All /</div>
              <div className="h4">{count}</div>
            </div>
          </div>
        )}
      </div>
      {description && (
        <div className="page-header__descr text-l js-services-text">{tp(description)}</div>
      )}
    </div>
  );
}
