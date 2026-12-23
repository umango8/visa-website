import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { useScroll } from 'framer-motion';
import Button from '@/components/ui/Button';
import AppLink from '@/components/ui/AppLink';
import Magnet from '@/components/ui/Magnet';
import Responsive from '@/components/ui/Responsive';
import { ChipsaIcon, InstagramIcon, TelegramIcon, WhatsappIcon } from '@/components/icons';
import { useIsomorphicLayoutEffect } from '@/hooks/useIsomorphicLayoutEffect';
import { formatPhoneHref } from '@/lib/format';
import { tp } from '@/lib/typograf';
import { POPUP_FEEDBACK, useFormServiceAndCountry, usePopups } from '@/state/atoms';

export interface FooterProps {
  phone?: string;
  email?: string;
  address?: string;
  mapLink?: string;
  tgLink?: string;
  instLink?: string;
  wpLink?: string;
}

export default function Footer({ phone, email, address, mapLink, tgLink, instLink, wpLink }: FooterProps) {
  const footerRef = useRef<HTMLElement | null>(null);
  const { scrollY } = useScroll();
  const [footerHeight, setFooterHeight] = useState(0);
  const [scrollHeight, setScrollHeight] = useState(0);
  const [, setFormState] = useFormServiceAndCountry();
  const { openPopup } = usePopups();

  useIsomorphicLayoutEffect(() => {
    const measure = () => {
      if (footerRef.current) {
        setFooterHeight(footerRef.current.clientHeight);
        document.documentElement.style.setProperty(
          '--footer-height',
          `${footerRef.current.clientHeight}px`
        );
      }
      setScrollHeight(
        Math.max(document.body.scrollHeight, document.documentElement.scrollHeight)
      );
    };
    measure();
    window.addEventListener('resize', measure);
    document.addEventListener('new-page-ready', measure);
    document.addEventListener('update-services', measure);
    return () => {
      window.removeEventListener('resize', measure);
      document.removeEventListener('new-page-ready', measure);
      document.removeEventListener('update-services', measure);
    };
  }, []);

  useEffect(() => {
    const unsub = scrollY.on('change', (val) => {
      if (scrollHeight - (val + footerHeight) - 40 < 0) {
        document.documentElement.classList.add('footer-visible');
      } else {
        document.documentElement.classList.remove('footer-visible');
      }
    });
    return () => unsub();
  }, [scrollY, scrollHeight, footerHeight]);

  return (
    <footer ref={footerRef} className="footer wrapper text-m js-section js-page-content">
      <Magnet className="footer__inner">
        <div className="footer__top" itemScope itemType="https://schema.org/Organization">
          {phone && (
            <div className="footer__phone">
              <div className="footer__label">P:</div>
              <a
                href={`tel:${formatPhoneHref(phone)}`}
                className="footer__link link link--light link--not-underlined"
                itemProp="telephone"
              >
                {phone}
              </a>
            </div>
          )}
          {email && (
            <div className="footer__mail">
              <div className="footer__label">E:</div>
              <a
                href={`mailto:${email}`}
                className="footer__link link link--light link--not-underlined"
                itemProp="email"
              >
                {email}
              </a>
            </div>
          )}
          {address && (
            <div className="footer__address">
              <div className="footer__label">A:</div>
              <div className="footer__link" itemProp="address">
                {tp(address)}
              </div>
              {mapLink && (
                <a
                  href={mapLink}
                  className="footer__link-map link link--light"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View on the map
                </a>
              )}
            </div>
          )}
          <meta itemProp="name" content="AC Concierge" />
        </div>
        <div className="footer__center">
          <Responsive className="window-decor">
            <Image
              src="/img/clouds-bg-1.webp"
              width={663}
              height={900}
              alt=""
              aria-hidden="true"
              className="window-decor__image"
              sizes="(max-width: 767px) 70vw, (max-width: 1024px) 38vw, 23vw"
            />
            <div className="footer__clouds-inner js-magnet-image">
              <Image
                src="/img/clouds.webp"
                width={2354}
                height={417}
                alt=""
                aria-hidden="true"
                className="footer__clouds"
              />
            </div>
          </Responsive>
          <Button
            className="footer__submit"
            onClick={() => {
              setFormState({ serviceId: -1, countryId: -1 });
              openPopup(POPUP_FEEDBACK);
            }}
          >
            Contact us
          </Button>
        </div>
        <div className="footer__bottom">
          <div className="footer__bottom-inner">
            <div className="footer__policy">
              <AppLink
                href="/privacy-policy/"
                target="_blank"
                className="footer__link link link--light"
              >
                Privacy Policy
              </AppLink>
            </div>
          </div>
          <div className="footer__developer developer">
            <div className="developer__icon">
              <ChipsaIcon />
            </div>
            <a
              href="https://chipsa.design/?utm_source=visacenter&utm_medium=works&utm_campaign=all"
              target="_blank"
              rel="noopener noreferrer nofollow"
              className="developer__link link link--light"
            >
              Made in Chipsa
            </a>
          </div>
          <div className="footer__social">
            {tgLink && (
              <Button
                tag="a"
                href={tgLink}
                aria-label="go to telegram"
                target="_blank"
                rel="noopener noreferrer"
                icon={<TelegramIcon />}
                geometryVariant="circle"
                variant="dark"
                className="footer__social-item"
              />
            )}
            {instLink && (
              <Button
                tag="a"
                href={instLink}
                aria-label="go to instagram"
                target="_blank"
                rel="noopener noreferrer"
                icon={<InstagramIcon />}
                geometryVariant="circle"
                variant="dark"
                className="footer__social-item"
              />
            )}
            {wpLink && (
              <Button
                tag="a"
                href={wpLink}
                aria-label="go to whatsapp"
                target="_blank"
                rel="noopener noreferrer"
                icon={<WhatsappIcon />}
                geometryVariant="circle"
                variant="dark"
                className="footer__social-item"
              />
            )}
          </div>
        </div>
      </Magnet>
    </footer>
  );
}
