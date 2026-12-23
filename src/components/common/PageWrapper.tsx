import React, { type HTMLAttributes, type ReactNode, useEffect } from 'react';
import classNames from 'classnames';
import { animate, usePresence } from 'framer-motion';
import AppLink from '@/components/ui/AppLink';
import { usePageTransition } from '@/state/atoms';
import type { BreadcrumbItem } from '@/types';

const exitAnimations: Record<string, () => Promise<void>> = {
  default: () =>
    new Promise((resolve) => {
      const bg = document.querySelector('.js-page-animate-bg');
      const content = document.querySelectorAll('.js-page-content');
      if (bg) {
        if (content.length) {
          animate(content, { y: -100, opacity: 0 }, { duration: 0.6, ease: 'easeInOut' });
        }
        animate(
          bg,
          { scaleY: 1 },
          {
            duration: 0.6,
            ease: 'easeIn',
            onComplete: () => {
              setTimeout(() => {
                resolve();
                bg.classList.add('is-in');
              }, 200);
            },
          }
        );
      } else {
        resolve();
      }
    }),
  instant: () => Promise.resolve(),
};

function Breadcrumbs({ breadcrumbs = [] }: { breadcrumbs?: BreadcrumbItem[] }) {
  return (
    <nav className="breadcrumbs visually-hidden" itemScope itemType="http://schema.org/BreadcrumbList">
      <ul className="list-unstyled">
        {breadcrumbs.map((item, idx) => (
          <li key={idx} itemProp="itemListElement" itemScope itemType="http://schema.org/ListItem">
            {item.href ? (
              <AppLink href={item.href} itemProp="item" data-hover={item.text}>
                {item.text}
              </AppLink>
            ) : (
              <span itemProp="item">{item.text}</span>
            )}
            <meta itemProp="position" content={`${idx + 1}`} />
          </li>
        ))}
      </ul>
    </nav>
  );
}

export interface PageWrapperProps extends HTMLAttributes<HTMLDivElement> {
  breadcrumbs?: BreadcrumbItem[];
  children: ReactNode;
}

export default function PageWrapper({ breadcrumbs = [], children, className, ...rest }: PageWrapperProps) {
  const [{ name }] = usePageTransition();
  const [isPresent, safeToRemove] = usePresence();

  useEffect(() => {
    if (!isPresent) {
      (exitAnimations[name] || exitAnimations.default)().then(() => safeToRemove?.());
    }
  }, [isPresent, name, safeToRemove]);

  return (
    <div {...rest} className={classNames('page', className)}>
      {breadcrumbs && breadcrumbs.length > 0 && <Breadcrumbs breadcrumbs={breadcrumbs} />}
      {children}
    </div>
  );
}
