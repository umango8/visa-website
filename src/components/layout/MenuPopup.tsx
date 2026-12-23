import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/router';
import classNames from 'classnames';
import { useRecoilValue } from 'recoil';
import Popup from '@/components/popups/Popup';
import Button from '@/components/ui/Button';
import AppLink from '@/components/ui/AppLink';
import { ArrowIcon } from '@/components/icons';
import { useCookies } from '@/hooks/useCookies';
import { fetchArticles, fetchOrderStatus } from '@/lib/api';
import { formatPhoneHref } from '@/lib/format';
import { tp } from '@/lib/typograf';
import { viewport } from '@/lib/viewport';
import {
  type HeaderTheme,
  POPUP_BLOG,
  POPUP_MENU,
  POPUP_ORDER,
  preloaderReadyState,
  useBlogSlug,
  useIsMenuOpened,
  usePopups,
  useScrollLock,
} from '@/state/atoms';
import type { ArticleSummary, OrderInfo, ServiceType, WeatherInfo } from '@/types';

const MONTHS = [
  'january', 'february', 'march', 'april', 'may', 'june',
  'july', 'august', 'september', 'october', 'november', 'december',
];
const DAYS = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];

function OrderCard({ order }: { order: OrderInfo | null }) {
  const { openPopup } = usePopups();

  if (order) {
    return (
      <div className="menu__card menu__card--order">
        <span className="menu__card-label text-s">
          {order.service_name} {order.country_name}
        </span>
        <span className="menu__card-text menu__card-text--offset-top text-m">{order.status}</span>
        <Button
          tag="span"
          geometryVariant="arrow"
          icon={<ArrowIcon />}
          className="menu__card-btn menu__card-btn--order"
        />
      </div>
    );
  }

  return (
    <button
      type="button"
      className="menu__card menu__card--order"
      onClick={() => openPopup(POPUP_ORDER)}
    >
      <span className="menu__card-label text-s">Information</span>
      <span className="menu__card-link-order text-m link link--not-underlined">
        Check order status
      </span>
      <Button
        tag="span"
        geometryVariant="arrow"
        icon={<ArrowIcon />}
        className="menu__card-btn menu__card-btn--order"
      />
    </button>
  );
}

interface MenuContentProps {
  phone?: string;
  weather?: WeatherInfo | null;
  weather_text?: string;
  article?: ArticleSummary | null;
  newsCount: number;
  order: OrderInfo | null;
  date: string;
  time: string;
  serviceTypes?: ServiceType[];
  isFirstOpen: boolean;
}

function MenuContent({
  phone,
  weather,
  weather_text,
  article,
  newsCount,
  order,
  date,
  time,
  serviceTypes,
  isFirstOpen,
}: MenuContentProps) {
  const router = useRouter();
  const contentRef = useRef<HTMLDivElement | null>(null);
  const navRef = useRef<HTMLDivElement | null>(null);
  const [collapsed, setCollapsed] = useState(router.pathname === '/' && isFirstOpen);
  const [, setBlogSlug] = useBlogSlug();
  const { openPopup, closePopup } = usePopups();
  const dragStartX = useRef(0);

  useEffect(() => {
    setCollapsed(router.pathname === '/' && isFirstOpen);
  }, [router.pathname, isFirstOpen]);

  const swipeClose = () => {
    closePopup(POPUP_MENU);
    const inner = contentRef.current?.closest('.popup__inner');
    if (inner) {
      inner.classList.add('is-to-right');
      setTimeout(() => inner.classList.remove('is-to-right'), 1000);
    }
  };

  useEffect(() => {
    let popupEl: Element | null = null;
    const onClick = (e: Event) => {
      const target = e.target as HTMLElement | null;
      if (!(target?.closest?.('a') || target?.closest?.('.popup__overlay'))) {
        const h = navRef.current?.scrollHeight;
        if (navRef.current && h) navRef.current.style.setProperty('--height', `${h}px`);
        setCollapsed(false);
      }
    };
    if (contentRef.current && isFirstOpen) {
      popupEl = contentRef.current.closest('.popup');
      popupEl?.addEventListener('click', onClick, { once: true });
    }
    return () => popupEl?.removeEventListener('click', onClick);
  }, [collapsed, isFirstOpen]);

  useEffect(() => {
    const onScroll = () => {
      if (window.scrollY > viewport.height) {
        closePopup(POPUP_MENU);
        document.removeEventListener('scroll', onScroll);
      }
    };
    if (isFirstOpen) document.addEventListener('scroll', onScroll);
    return () => document.removeEventListener('scroll', onScroll);
  }, [isFirstOpen, closePopup]);

  return (
    <div
      ref={contentRef}
      onPointerDown={(e) => {
        dragStartX.current = e.pageX;
      }}
      onPointerUp={(e) => {
        if (e.pageX - 20 > dragStartX.current) swipeClose();
      }}
      className={classNames('menu__content', {
        'menu__content--clickable': collapsed,
      })}
    >
      <div className="menu__content-close-icon" />
      <div className="menu__header">
        <div className="menu__time">
          <div className="menu__time-number text-xl">{time}</div>
          <div className="menu__time-text tex-s">(TBS)</div>
        </div>
        <div className="menu__date text-s">{tp(date)}</div>
      </div>
      <div
        ref={navRef}
        className={classNames('menu__nav', { 'menu__nav--closed': collapsed })}
        style={{ height: collapsed ? '0px' : '' }}
      >
        <nav className="menu-nav">
          {serviceTypes && serviceTypes.length > 0 && (
            <div className="menu-nav__item">
              <div className="menu-nav__name text-xxl">Services</div>
              <div className="menu-nav__services-list">
                {serviceTypes.map((st, idx) => (
                  <AppLink
                    key={idx}
                    href={`/services/${st.slug}`}
                    className="menu-nav__services-item text-m link link--not-underlined"
                  >
                    {st.name}
                  </AppLink>
                ))}
              </div>
            </div>
          )}
          <div className="menu-nav__item text-xxl">
            <AppLink href="/about" className="link link--not-underlined">
              About Us
            </AppLink>
          </div>
          <div className="menu-nav__item text-xxl">
            <AppLink href="/blog" className="link link--not-underlined">
              Blog
            </AppLink>
          </div>
          <div className="menu-nav__item text-xxl">
            <AppLink href="/contacts" className="link link--not-underlined">
              Contacts
            </AppLink>
          </div>
          {phone && (
            <div className="menu-nav__item menu-nav__item--phone">
              <AppLink href={`tel:${formatPhoneHref(phone)}`} className="link link--not-underlined">
                {phone}
              </AppLink>
            </div>
          )}
        </nav>
      </div>
      <div className="menu__cards">
        <OrderCard order={order} />
        {newsCount > 0 && (
          <AppLink href="/articles?type=news" className="menu__card menu__card--news">
            <div className="menu__card-number h6">+{newsCount}</div>
            <div className="menu__card-label text-s">news</div>
            <Button tag="div" geometryVariant="arrow" icon={<ArrowIcon />} className="menu__card-btn" />
          </AppLink>
        )}
        {weather && (
          <AppLink href={`/services/visa/${weather.service_slug}`} className="menu__card">
            <div className="menu__card-row">
              <div className="menu__card-number h6">
                {`${weather.weather ? `+${weather.weather}` : weather.weather}\u00b0`}
              </div>
              <div className="menu__card-label menu__card-label--weather text-s">
                ( {`${weather.country ?? ''}, ${weather.city ?? ''}`} )
              </div>
            </div>
            {weather_text && <div className="menu__card-text">{tp(weather_text)}</div>}
            <Button tag="div" geometryVariant="arrow" icon={<ArrowIcon />} className="menu__card-btn" />
          </AppLink>
        )}
        {article && (
          <AppLink
            href={`/blog?article=${article.slug}`}
            className="menu__card menu__card-row"
            onClick={(e) => {
              e.preventDefault();
              openPopup(POPUP_BLOG);
              setBlogSlug(article.slug);
            }}
          >
            {article.picture?.src && (
              <span className="menu__card-pic">
                <Image
                  src={article.picture.src}
                  width={100}
                  height={100}
                  alt={article.picture.alt || article.name || ''}
                  className="responsive__item"
                  sizes="(max-width: 1024px) 60vw, 40vw"
                />
              </span>
            )}
            <span className="menu__card-right">
              <span className="menu__card-label text-s">Article</span>
              <span className="menu__card-text menu__card-text--offset-top text-m">
                {tp(article.name)}
              </span>
            </span>
            <Button tag="span" geometryVariant="arrow" icon={<ArrowIcon />} className="menu__card-btn" />
          </AppLink>
        )}
      </div>
    </div>
  );
}

function MenuContainer({
  phone,
  weather,
  weather_text,
  article,
  serviceTypes,
  isFirstOpen,
}: Omit<MenuContentProps, 'newsCount' | 'order' | 'date' | 'time'>) {
  const [cookies, setCookie] = useCookies([
    'COOKIES_LAST_DATE',
    'COOKIES_USER_PHONE',
    'COOKIES_ORDER_NUMBER',
  ]);
  const [order, setOrder] = useState<OrderInfo | null>(null);
  const [newsCount, setNewsCount] = useState(-1);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const now = new Date();
  const dateLabel = mounted ? `${MONTHS[now.getMonth()]} ${now.getDate()}, ${DAYS[now.getDay()]}` : '';
  const timeLabel = mounted
    ? now.toLocaleString('en-GB', {
        timeZone: 'Asia/Tbilisi',
        hour: '2-digit',
        minute: '2-digit',
      })
    : '';

  useEffect(() => {
    fetchArticles({
      params: {
        type: 'news',
        date_from: cookies.COOKIES_LAST_DATE,
      },
    }).then((res) => {
      setNewsCount(res?.total ?? -1);
      setCookie('COOKIES_LAST_DATE', Date.now());
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (cookies.COOKIES_USER_PHONE && cookies.COOKIES_ORDER_NUMBER) {
      fetchOrderStatus({
        id: cookies.COOKIES_ORDER_NUMBER,
        phone: cookies.COOKIES_USER_PHONE,
      }).then((res) => setOrder(res?.data ?? null));
    }
  }, [cookies.COOKIES_USER_PHONE, cookies.COOKIES_ORDER_NUMBER]);

  return (
    <MenuContent
      phone={phone}
      weather={weather}
      weather_text={weather_text}
      article={article}
      newsCount={newsCount}
      order={order}
      date={dateLabel}
      time={timeLabel}
      serviceTypes={serviceTypes}
      isFirstOpen={isFirstOpen}
    />
  );
}

export interface MenuPopupProps {
  phone?: string;
  theme: HeaderTheme;
  weather?: WeatherInfo | null;
  weather_text?: string;
  article?: ArticleSummary | null;
  serviceTypes?: ServiceType[];
}

export default function MenuPopup({
  phone,
  theme,
  weather,
  weather_text,
  article,
  serviceTypes,
}: MenuPopupProps) {
  const router = useRouter();
  const [isFirstOpen, setIsFirstOpen] = useState(true);
  const preloaderReady = useRecoilValue(preloaderReadyState);
  const [, setScrollLock] = useScrollLock();
  const isMenuOpen = useIsMenuOpened();
  const { openPopup, closePopup } = usePopups();

  useEffect(() => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(min-width: 768px)').matches &&
      router.pathname === '/' &&
      preloaderReady
    ) {
      const t = setTimeout(() => {
        openPopup(POPUP_MENU);
        setTimeout(() => setScrollLock(false), 100);
      }, 1500);
      return () => clearTimeout(t);
    }
    closePopup(POPUP_MENU);
  }, [router.pathname, preloaderReady, closePopup, openPopup, setScrollLock]);

  return (
    <>
      <Button
        className={classNames('header__menu btn-menu js-menu-toggler js-header-item', {
          'is-active': isMenuOpen,
        })}
        geometryVariant="circle-lg"
        variant={theme === 'light' ? 'bordered-light' : 'bordered'}
        aria-label="открыть меню"
        onClick={() => {
          if (isMenuOpen) {
            closePopup(POPUP_MENU);
          } else {
            openPopup(POPUP_MENU);
            if (isFirstOpen) setIsFirstOpen(false);
          }
        }}
      >
        <span className="btn-menu__inner">
          <span className="btn-menu__line" />
        </span>
      </Button>
      <Popup
        name={POPUP_MENU}
        className={classNames(POPUP_MENU, { 'menu--opened': isMenuOpen })}
        onClickOutsideIgnoredSelector=".js-menu-toggler"
        propagateClicks
      >
        <MenuContainer
          phone={phone}
          weather={weather}
          weather_text={weather_text}
          article={article}
          serviceTypes={serviceTypes}
          isFirstOpen={isFirstOpen}
        />
      </Popup>
    </>
  );
}
