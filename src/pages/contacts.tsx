import React from 'react';
import type { GetStaticProps } from 'next';
import PageWrapper from '@/components/common/PageWrapper';
import PreloaderGate from '@/components/common/PreloaderGate';
import BackLink from '@/components/ui/BackLink';
import Button from '@/components/ui/Button';
import { ContactsPageAnimation } from '@/hooks/usePageAnimations';
import { formatPhoneHref } from '@/lib/format';
import { tp } from '@/lib/typograf';
import { POPUP_FEEDBACK, useFormServiceAndCountry, usePopups } from '@/state/atoms';
import contactsData from '@/data/pages/contacts.json';
import type { SharedPageProps, SocnetItem } from '@/types';

interface ContactsPageProps extends SharedPageProps {
  socnet?: SocnetItem[];
}

export default function ContactsPage({
  breadcrumbs,
  phone,
  email,
  address,
  mapLink,
  socnet = [],
}: ContactsPageProps) {
  const { openPopup } = usePopups();
  const [, setFormState] = useFormServiceAndCountry();

  return (
    <PageWrapper breadcrumbs={breadcrumbs}>
      <PreloaderGate>
        <ContactsPageAnimation />
      </PreloaderGate>
      <h1 className="visually-hidden">Контакты</h1>
      <div className="contacts wrapper js-page-content js-header-theme-trigger">
        <div className="contacts__back js-contacts-back">
          <BackLink />
        </div>
        <div className="clip-inner contacts__name h1">
          <div className="js-contacts-title">GlobalPath Visa Center</div>
        </div>
        {phone && (
          <div className="contacts__item contacts__phone js-contacts-content">
            <div className="footer__label text-m">P:</div>
            <a
              href={`tel:${formatPhoneHref(phone)}`}
              className="footer__link link link--not-underlined text-xxl"
            >
              {phone}
            </a>
          </div>
        )}
        {email && (
          <div className="contacts__item contacts__mail js-contacts-content">
            <div className="footer__label text-m">E:</div>
            <a
              href={`mailto:${email}`}
              className="footer__link link link--not-underlined text-xxl"
            >
              {email}
            </a>
          </div>
        )}
        {address && (
          <div className="contacts__item contacts__address js-contacts-content">
            <div className="footer__label text-m">А:</div>
            <div className="footer__link text-xxl">{tp(address)}</div>
            {mapLink && (
              <a
                href={mapLink}
                className="footer__link-map link text-m"
                target="_blank"
                rel="noopener noreferrer"
              >
                Find us here
              </a>
            )}
          </div>
        )}
        <div className="contacts__feedback js-contacts-content">
          <div className="contacts__feedback-inner">
            <div className="contacts__feedback-name text-s">Form</div>
            <div className="contacts__feedback-bottom">
              <div className="contacts__feedback-title">
                {tp('Contact us, and we will start turning your dream into reality')}
              </div>
              <Button
                className="contacts__feedback-btn"
                onClick={() => {
                  setFormState({ serviceId: -1, countryId: -1 });
                  openPopup(POPUP_FEEDBACK);
                }}
              >
                Contact
              </Button>
            </div>
          </div>
        </div>
        <div className="contacts__social js-contacts-content">
          {socnet &&
            socnet.length > 0 &&
            socnet.map((s, idx) => (
              <Button
                key={idx}
                tag="a"
                href={s.link}
                aria-label={`go to ${s.name}`}
                target="_blank"
                rel="noopener noreferrer"
                stringIcon={s.icon}
                geometryVariant="circle"
                className="footer__social-item"
              />
            ))}
        </div>
      </div>
    </PageWrapper>
  );
}

export const getStaticProps: GetStaticProps<ContactsPageProps> = async () => {
  return {
    props: contactsData as ContactsPageProps,
  };
};
