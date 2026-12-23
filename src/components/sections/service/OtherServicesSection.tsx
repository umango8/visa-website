import React from 'react';
import Image from 'next/image';
import classNames from 'classnames';
import Button from '@/components/ui/Button';
import AppLink from '@/components/ui/AppLink';
import Responsive from '@/components/ui/Responsive';
import { ArrowIcon } from '@/components/icons';
import { tp } from '@/lib/typograf';
import type { ServiceListItem } from '@/types';

export interface OtherServicesSectionProps {
  list?: ServiceListItem[];
  type: string;
  className?: string;
}

export default function OtherServicesSection({
  list = [],
  type,
  className,
}: OtherServicesSectionProps) {
  let heading = 'Other bank cards';
  if (type === 'visa') heading = 'Other visas';
  else if (type === 'sengeskaia-viza') heading = 'Other overseas visas';
  else if (type === 'citizenship') heading = 'Other citizenships';
  else if (type === 'resident') heading = 'Other residence permits';

  return (
    <div className={classNames('other-services', className)}>
      <Button
        tag={AppLink}
        href={`/services/${type}`}
        geometryVariant="arrow"
        icon={<ArrowIcon />}
        className="other-services__title text-xxl"
      >
        {heading}
      </Button>
      <ul className="other-services__list list-unstyled scroller-tablet">
        {list.map((item, idx) => (
          <li key={idx} className="other-services__item">
            <AppLink href={`/services/${type}/${item.slug}`} className="other-service">
              {item.picture?.src && (
                <div className="other-service__pic">
                  <Responsive className="other-service__pic-inner">
                    <Image
                      src={item.picture.src}
                      width={146}
                      height={198}
                      alt={item.picture.alt || item.name || ''}
                      className="other-service__image"
                      sizes="(max-width: 1024px) 80vw, 60vw"
                    />
                  </Responsive>
                </div>
              )}
              <div className="other-service__right">
                <div className="other-service__characteristics">
                  {item.utp &&
                    item.utp.length > 0 &&
                    item.utp.map((u, uIdx) => (
                      <div key={uIdx} className="visas-section__item-characteristic">
                        <div className="visas-section__item-characteristic-label text-s">
                          {u.name}:
                        </div>
                        <div className="clip-inner">
                          <div className="visas-section__item-characteristic-value text-xxl">
                            {tp(u.value)}
                          </div>
                        </div>
                      </div>
                    ))}
                </div>
                <div className="other-service__name h6">
                  {item.name}
                  <Button
                    tag="div"
                    geometryVariant="arrow"
                    icon={<ArrowIcon />}
                    className="other-service__btn"
                  />
                </div>
              </div>
            </AppLink>
          </li>
        ))}
      </ul>
    </div>
  );
}
