import React, { useState } from 'react';
import Image from 'next/image';
import Button from '@/components/ui/Button';
import AppLink from '@/components/ui/AppLink';
import Reveal from '@/components/ui/Reveal';
import Select from '@/components/ui/Select';
import { ArrowIcon } from '@/components/icons';
import { useDevice } from '@/state/atoms';
import type { ImageAsset, ServiceGroup, ServiceType } from '@/types';

export interface ActionSectionProps {
  image: ImageAsset;
  serviceTypes?: ServiceType[];
  servicesArray?: ServiceGroup[];
}

export default function ActionSection({
  image,
  serviceTypes = [],
  servicesArray = [],
}: ActionSectionProps) {
  const [device] = useDevice();
  const defaultIdx = Math.max(0, serviceTypes.findIndex((s) => s.slug === 'visa'));
  const [selectedType, setSelectedType] = useState<string | undefined>(serviceTypes[defaultIdx]?.slug);
  const services = servicesArray.find((g) => g.slug === selectedType)?.services || [];
  const [selectedSlug, setSelectedSlug] = useState<string | undefined>(services[0]?.slug);
  const href = selectedType && selectedSlug ? `/services/${selectedType}/${selectedSlug}` : undefined;

  return (
    <section
      className="action-section section-light js-header-theme-trigger js-page-content"
      data-theme="light"
    >
      <Reveal type="custom">
        <div className="counts-section__pic-inner">
          <div className="counts-section__pic">
            <Image
              src={image.src}
              alt={image.alt ?? ''}
              aria-hidden="true"
              className="counts-section__image"
              fill
              sizes="100vw"
            />
          </div>
        </div>
      </Reveal>
      <div className="action-section__inner">
        <div className="action-section__title">Start now</div>
        {serviceTypes.length > 0 && (
          <div className="action-section__ctrl">
            <Select
              name="blog-sort"
              label="Сортировать по"
              className="page-filters__select-item page-filters__select-item--sort"
              items={serviceTypes}
              variant="filter"
              variantSize="lg"
              theme="light"
              placement={device === 'vertical-mobile' ? 'bottom-start' : 'bottom-end'}
              installedIndex={defaultIdx}
              onChangeHandler={(_, item) => setSelectedType(item.slug)}
            />
          </div>
        )}
        {services.length > 0 && (
          <div className="action-section__ctrl">
            <Select
              name="blog-sort"
              label="Сортировать по"
              className="page-filters__select-item page-filters__select-item--sort"
              items={services}
              variant="filter"
              variantSize="lg"
              theme="light"
              placement="bottom-end"
              installedIndex={0}
              onChangeHandler={(_, item) => setSelectedSlug(item.slug)}
            />
          </div>
        )}
        {href && (
          <div className="action-section__link">
            <Button tag={AppLink} href={href} geometryVariant="arrow" icon={<ArrowIcon />} />
          </div>
        )}
      </div>
    </section>
  );
}
