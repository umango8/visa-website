import React, { useState } from 'react';
import classNames from 'classnames';
import { AnimatePresence, motion } from 'framer-motion';
import Button from '@/components/ui/Button';
import AppLink from '@/components/ui/AppLink';
import Reveal from '@/components/ui/Reveal';
import { ArrowIcon } from '@/components/icons';
import { tp } from '@/lib/typograf';
import type { ServiceListItem } from '@/types';

const typeMap: Record<string, string> = {
  visa: 'Visa',
  citizenship: 'Citizenship',
  resident: 'Resident',
  card: 'card',
};

export interface ServicesModalProps {
  items?: ServiceListItem[];
  count?: number | string;
  title: string;
  typeService?: string;
}

export default function ServicesModal({ items = [], count, title, typeService }: ServicesModalProps) {
  const [open, setOpen] = useState(false);

  return (
    <Reveal>
      <div className="section__modal">
        <AnimatePresence mode="wait">
          {open && (
            <motion.div
              initial={{ scaleY: 0 }}
              animate={{ scaleY: 1, transition: { duration: 0.5, ease: 'easeInOut' } }}
              exit={{ scaleY: 0, transition: { ease: 'easeOut', delay: 0.3 } }}
              className={classNames('services-modal', { 'is-open': open })}
            >
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeInOut', delay: 0.3 } }}
                exit={{ opacity: 0, y: 20, transition: { ease: 'easeOut' } }}
                className="services-modal__inner"
              >
                <ul className="services-modal__list list-unstyled">
                  {items.map((item, idx) => {
                    const matchedType = Object.keys(typeMap).find(
                      (k) => typeMap[k].toLowerCase() === item.type?.toLowerCase()
                    );
                    const href = typeService
                      ? `/services/${typeService}/${item.slug}`
                      : `/services/${matchedType}/${item.slug}`;
                    return (
                      <li key={idx} className="services-modal__item">
                        <AppLink href={href} className="services-modal__item-inner">
                          {typeService
                            ? item.name && (
                                <div className="services-modal__item-name text-m">{tp(item.name)}</div>
                              )
                            : item.type && (
                                <div className="services-modal__item-name text-m">{tp(item.type)}</div>
                              )}
                          {item.utp &&
                            item.utp.length > 0 &&
                            item.utp.slice(0, 2).map((u, uIdx) => (
                              <div key={uIdx} className="services-modal__item-value text-s">
                                from {tp(u.value)}
                              </div>
                            ))}
                        </AppLink>
                      </li>
                    );
                  })}
                </ul>
                {typeService && (
                  <div className="services-modal__bottom">
                    <div
                      className="services-modal__title text-xl"
                      dangerouslySetInnerHTML={{ __html: tp(title) }}
                    />
                    {count && (
                      <div className="services-modal__link">
                        <Button
                          tag={AppLink}
                          href={`/services/${typeService}`}
                          geometryVariant="arrow"
                          icon={<ArrowIcon />}
                          count={count}
                          className="section-header__all-link theme-dark"
                        >
                          directions&nbsp;/
                        </Button>
                      </div>
                    )}
                  </div>
                )}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
        <button
          type="button"
          className={classNames('services-modal__trigger', { 'is-active': open })}
          onClick={() => setOpen((prev) => !prev)}
        >
          <span
            className="services-modal__trigger-text text-s"
            dangerouslySetInnerHTML={{ __html: title }}
          />
          <span className="services-modal__trigger-btn">
            <span className="services-modal__trigger-dot" />
            <span className="services-modal__trigger-dot" />
            <span className="services-modal__trigger-dot" />
          </span>
        </button>
      </div>
    </Reveal>
  );
}
