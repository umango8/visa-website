import React from 'react';
import type { GetStaticProps } from 'next';
import Image from 'next/image';
import PageWrapper from '@/components/common/PageWrapper';
import PreloaderGate from '@/components/common/PreloaderGate';
import PageHeader from '@/components/common/PageHeader';
import Button from '@/components/ui/Button';
import AppLink from '@/components/ui/AppLink';
import ParallaxFrame from '@/components/ui/ParallaxFrame';
import { ArrowIcon } from '@/components/icons';
import { ServicesListAnimation } from '@/hooks/usePageAnimations';
import { tp } from '@/lib/typograf';
import { POPUP_ADDITIONAL_SERVICE, useAdditionalServiceSlug, usePopups } from '@/state/atoms';
import additionalServicesData from '@/data/pages/additionalServices.json';
import type { AdditionalServiceItem, SharedPageProps } from '@/types';

function AdditionalServiceCard({ item }: { item: AdditionalServiceItem }) {
  const { openPopup } = usePopups();
  const [, setSlug] = useAdditionalServiceSlug();

  return (
    <a
      href={item.slug}
      role="button"
      className="additional-service"
      onClick={(e) => {
        e.preventDefault();
        openPopup(POPUP_ADDITIONAL_SERVICE);
        setSlug(item.slug);
      }}
    >
      {item.picture?.src && (
        <div className="additional-service__pic">
          <div className="responsive__item">
            <ParallaxFrame direction={1}>
              <Image
                src={item.picture.src}
                alt={item.name}
                aria-hidden="true"
                className="additional-service__image"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </ParallaxFrame>
          </div>
        </div>
      )}
      <h2 className="additional-service__name h7">
        <span className="additional-service__name-text">{tp(item.name)}</span>
        <Button
          tag="span"
          geometryVariant="arrow"
          icon={<ArrowIcon />}
          className="additional-service__btn"
        />
      </h2>
      <div className="additional-service__descr">{tp(item.description)}</div>
    </a>
  );
}

interface AdditionalServicesPageProps extends SharedPageProps {
  title?: string;
  description?: string;
  total?: number;
  items?: AdditionalServiceItem[];
}

export default function AdditionalServicesPage({
  breadcrumbs,
  title,
  description,
  total,
  items = [],
  serviceTypes = [],
}: AdditionalServicesPageProps) {
  return (
    <PageWrapper breadcrumbs={breadcrumbs}>
      <PreloaderGate>
        <ServicesListAnimation />
      </PreloaderGate>
      <div className="wrapper js-page-content js-header-theme-trigger">
        <PageHeader title={title} description={description} count={total} />
        {items.length > 0 && (
          <div className="additional-services js-services-content">
            <ul className="additional-services__list list-unstyled">
              {items.map((item) => (
                <li key={item.id ?? item.slug} className="additional-services__item">
                  <AdditionalServiceCard item={item} />
                </li>
              ))}
              <li
                key="others"
                className="additional-services__item additional-services__item--others"
              >
                <div className="additional-services__item-name text-l">
                  Popular <br /> Services
                </div>
                <ul className="popup-services-list list-unstyled">
                  {serviceTypes.map((st, idx) => (
                    <li key={idx} className="popup-services-list__item">
                      <AppLink href={st.slug} className="popup-services-item">
                        <div className="popup-services-item__left">
                          <div className="popup-services-item__name text-xxl">{st.name}</div>
                        </div>
                        <div className="popup-services-item__right">
                          <div className="popup-services-item__count text-xxl">{st.count}</div>
                        </div>
                        <Button
                          tag="div"
                          geometryVariant="arrow"
                          icon={<ArrowIcon />}
                          className="additional-services__item-btn"
                        />
                      </AppLink>
                    </li>
                  ))}
                </ul>
              </li>
            </ul>
          </div>
        )}
      </div>
    </PageWrapper>
  );
}

export const getStaticProps: GetStaticProps<AdditionalServicesPageProps> = async () => {
  return {
    props: additionalServicesData as AdditionalServicesPageProps,
  };
};
