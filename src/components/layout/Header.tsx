import React, { useEffect } from 'react';
import classNames from 'classnames';
import Button from '@/components/ui/Button';
import AppLink from '@/components/ui/AppLink';
import ServicesPopup from '@/components/popups/ServicesPopup';
import MenuPopup from './MenuPopup';
import { LogoIcon, MailIcon } from '@/components/icons';
import { formatPhoneHref } from '@/lib/format';
import {
  type HeaderTheme,
  POPUP_FEEDBACK,
  useFormServiceAndCountry,
  useHeaderTheme,
  useIsFeedbackPopupOpened,
  usePopups,
} from '@/state/atoms';
import type {
  AdditionalServicesResponse,
  ArticleSummary,
  ServiceType,
  WeatherInfo,
} from '@/types';

const THEMES: HeaderTheme[] = ['light', 'dark'];

export interface HeaderProps {
  phone?: string;
  blogArticles?: ArticleSummary[];
  blogNews?: ArticleSummary[];
  weather?: WeatherInfo | null;
  weather_text?: string;
  article?: ArticleSummary | null;
  serviceTypes?: ServiceType[];
  additionalServicesResponse?: AdditionalServicesResponse;
}

export default function Header({
  phone,
  blogArticles,
  blogNews,
  weather,
  weather_text,
  article,
  serviceTypes,
  additionalServicesResponse,
}: HeaderProps) {
  const [theme, setTheme] = useHeaderTheme();
  const [, setFormState] = useFormServiceAndCountry();
  const isFeedbackOpen = useIsFeedbackPopupOpened();
  const { openPopup, closePopup } = usePopups();

  useEffect(() => {
    let observer: IntersectionObserver | undefined;
    function setup() {
      observer?.disconnect();
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const target = entry.target as HTMLElement;
              const targetTheme = target.dataset.theme as HeaderTheme | undefined;
              setTheme(targetTheme && THEMES.includes(targetTheme) ? targetTheme : 'dark');
            }
          });
        },
        { rootMargin: '-0% 0% -100% 0%', threshold: [0, 1] }
      );
      Array.from(document.querySelectorAll('.js-header-theme-trigger')).forEach((el) => {
        observer?.observe(el);
      });
    }
    setup();
    document.addEventListener('new-page-ready', setup);
    return () => {
      observer?.disconnect();
      document.removeEventListener('new-page-ready', setup);
    };
  }, [setTheme]);

  return (
    <header className={classNames('header wrapper text-s', `header--${theme}`)}>
      <div className="header__inner">
        <div className="header__logo js-header-item">
          <AppLink href="/" className="header__logo-link" aria-label="go to home">
            <LogoIcon />
          </AppLink>
        </div>
        <div className="header__center">
          <ServicesPopup
            theme={theme}
            blogArticles={blogArticles}
            blogNews={blogNews}
            serviceTypes={serviceTypes}
            additionalServicesResponse={additionalServicesResponse}
          />
        </div>
        <div className="header__right">
          {phone && (
            <div className="header__phone js-header-item">
              <AppLink href={`tel:${formatPhoneHref(phone)}`} className="link link--not-underlined">
                {phone}
              </AppLink>
            </div>
          )}
          <div className="header__ctrls">
            <Button
              className="header__form js-header-item"
              geometryVariant="circle-lg"
              variant={theme === 'light' ? 'light' : 'default'}
              icon={<MailIcon />}
              aria-label="открыть форму обратной связи"
              onClick={() => {
                if (isFeedbackOpen) {
                  closePopup(POPUP_FEEDBACK);
                } else {
                  setFormState({ serviceId: -1, countryId: -1 });
                  openPopup(POPUP_FEEDBACK);
                }
              }}
            >
              Contact us
            </Button>
            <MenuPopup
              phone={phone}
              theme={theme}
              weather={weather}
              weather_text={weather_text}
              article={article}
              serviceTypes={serviceTypes}
            />
          </div>
        </div>
      </div>
    </header>
  );
}
