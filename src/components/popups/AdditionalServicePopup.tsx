import React from 'react';
import Image from 'next/image';
import { useQuery } from '@tanstack/react-query';
import Popup from './Popup';
import Reveal from '@/components/ui/Reveal';
import Responsive from '@/components/ui/Responsive';
import Button from '@/components/ui/Button';
import { fetchAdditionalServiceBySlug } from '@/lib/api';
import { tp } from '@/lib/typograf';
import {
  POPUP_ADDITIONAL_SERVICE,
  POPUP_FEEDBACK,
  useAdditionalServiceSlug,
  useFormServiceAndCountry,
  usePopups,
} from '@/state/atoms';

export default function AdditionalServicePopup() {
  const [slug] = useAdditionalServiceSlug();
  const { data, isFetching } = useQuery({
    queryKey: ['additional-service', slug],
    queryFn: ({ signal }) => fetchAdditionalServiceBySlug(slug, { signal }),
    enabled: Boolean(slug),
    keepPreviousData: true,
    retry: false,
  });

  const [, setFormState] = useFormServiceAndCountry();
  const { openPopup } = usePopups();

  return (
    <Popup name={POPUP_ADDITIONAL_SERVICE} className="blog-popup add-service-popup">
      {isFetching && <div className="blog-popup__loader loader" />}
      {!isFetching &&
        (data ? (
          <>
            <Reveal>
              <div className="add-service-popup__top">
                {data.picture?.src && (
                  <div className="add-service-popup__pic-inner">
                    <Responsive className="add-service-popup__pic">
                      <Image
                        src={data.picture.src}
                        alt={data.picture.alt ?? data.name}
                        fill
                        sizes="(max-width: 767px) 50vw, 30vw"
                      />
                    </Responsive>
                  </div>
                )}
                <div className="add-service-popup__name h7">{data.name}</div>
                <Button
                  className="add-service-popup__form-btn"
                  aria-label="открыть форму обратной связи"
                  variant="gray"
                  onClick={() => {
                    setFormState({ serviceId: data.id ?? -1, countryId: -1 });
                    openPopup(POPUP_FEEDBACK);
                  }}
                >
                  Order a service
                </Button>
              </div>
            </Reveal>
            <div className="add-service-popup__content">
              <div className="add-service-popup__charactericstics scroller-tablet">
                {data.utp &&
                  data.utp.length > 0 &&
                  data.utp.map((u, idx) => (
                    <div
                      key={idx}
                      className="visas-section__item-characteristic scroller-tablet__item"
                    >
                      <div className="visas-section__item-characteristic-label text-s">
                        {tp(u.name)}
                      </div>
                      <div className="clip-inner">
                        <div className="visas-section__item-characteristic-value text-xxl">
                          {tp(u.value)}
                        </div>
                      </div>
                    </div>
                  ))}
              </div>
              <div
                className="add-service-popup__text"
                dangerouslySetInnerHTML={{ __html: tp(data.description) }}
              />
            </div>
          </>
        ) : (
          <div className="blog-popup__header">Ничего не найдено</div>
        ))}
    </Popup>
  );
}
