import React from 'react';
import Image from 'next/image';
import Button from '@/components/ui/Button';
import Responsive from '@/components/ui/Responsive';
import { ArrowIcon } from '@/components/icons';
import { tp } from '@/lib/typograf';
import {
  POPUP_ADDITIONAL_SERVICE,
  POPUP_FEEDBACK,
  useAdditionalServiceSlug,
  useFormServiceAndCountry,
  usePopups,
} from '@/state/atoms';
import type { AdditionalServiceItem, ImageAsset } from '@/types';

function HelpfulServiceLink({ item }: { item: AdditionalServiceItem }) {
  const { openPopup } = usePopups();
  const [, setSlug] = useAdditionalServiceSlug();

  return (
    <a
      href={item.slug}
      className="popup-services-item"
      onClick={(e) => {
        e.preventDefault();
        openPopup(POPUP_ADDITIONAL_SERVICE);
        setSlug(item.slug);
      }}
    >
      <div className="popup-services-item__left">
        <div className="popup-services-item__name text-xxl">{item.name}</div>
      </div>
      <Button
        tag="div"
        geometryVariant="arrow"
        icon={<ArrowIcon />}
        className="additional-services__item-btn"
      />
    </a>
  );
}

export interface FormSectionProps {
  serviceId?: number;
  countryId?: number;
  title?: string;
  image?: ImageAsset | null;
  additionalServices?: AdditionalServiceItem[];
}

export default function FormSection({
  serviceId,
  countryId,
  title,
  image,
  additionalServices = [],
}: FormSectionProps) {
  const { openPopup } = usePopups();
  const [, setFormState] = useFormServiceAndCountry();

  return (
    <section className="detail-section form-section wrapper js-header-theme-trigger js-page-content">
      {image?.src && title && (
        <div className="form-section__left">
          <Responsive className="form-section__pic">
            <Image
              src={image.src}
              alt={image.alt ?? title}
              width={image.width}
              height={image.height}
            />
          </Responsive>
          <div className="form-section__card">
            <div className="form-section__card-name text-s">Application</div>
            <div className="form-section__card-bottom">
              <div className="form-section__card-text">{tp(title)}</div>
              <div className="form-section__card-btn">
                <Button
                  aria-label="открыть форму обратной связи"
                  onClick={() => {
                    setFormState({ serviceId: serviceId ?? -1, countryId: countryId ?? -1 });
                    openPopup(POPUP_FEEDBACK);
                  }}
                  className="text-m"
                >
                  Apply
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
      {additionalServices && additionalServices.length > 0 && (
        <div className="form-section__right">
          <div className="form-section__useful-title">
            May
            <br />
            help /
          </div>
          <div className="form-section__useful-list">
            {additionalServices.map((item, idx) => (
              <div key={idx} className="form-section__useful-item">
                <HelpfulServiceLink item={item} />
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
