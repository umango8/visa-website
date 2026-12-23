import React, { useEffect, useRef, useState } from 'react';
import classNames from 'classnames';
import { AnimatePresence, motion } from 'framer-motion';
import Popup from './Popup';
import Button from '@/components/ui/Button';
import AppLink from '@/components/ui/AppLink';
import BlogCard from '@/components/common/BlogCard';
import { ArrowIcon, PlusIcon } from '@/components/icons';
import {
  type HeaderTheme,
  POPUP_SERVICES,
  useDevice,
  useIsBlogPopupOpened,
  useIsServicesPopupOpened,
  usePopups,
} from '@/state/atoms';
import type { AdditionalServicesResponse, ArticleSummary, ServiceType } from '@/types';

function BlogPopupTabs({
  blogNews,
  blogArticles,
}: {
  blogNews?: ArticleSummary[];
  blogArticles?: ArticleSummary[];
}) {
  const [tab, setTab] = useState<'articles' | 'news'>('articles');
  const { setOpenedPopups } = usePopups();

  return (
    <>
      <div className="popup-blog-inner__header">
        <div className="popup-blog-inner__tabs">
          <Button
            geometryVariant="tab"
            className={classNames('popup-blog-inner__tab', { 'is-active': tab === 'articles' })}
            onClick={() => setTab('articles')}
          >
            Articles
          </Button>
        </div>
        <div className="popup-blog-inner__link">
          <Button
            href="/blog"
            tag={AppLink}
            geometryVariant="arrow"
            icon={<ArrowIcon />}
            onClick={() => setOpenedPopups([])}
          >
            All
          </Button>
        </div>
      </div>
      <AnimatePresence mode="wait">
        {tab === 'articles' && blogArticles && blogArticles.length > 0 && (
          <motion.ul
            key="services"
            initial={{ opacity: 0, y: '20px' }}
            animate={{ opacity: 1, y: '0px', transition: { duration: 0.5, ease: 'easeInOut' } }}
            exit={{ opacity: 0, y: '10px', transition: { ease: 'easeOut' } }}
            className="popup-blog-inner__list list-unstyled"
          >
            {blogArticles.map((item) => (
              <li key={item.id ?? item.slug} className="popup-blog-inner__item">
                <BlogCard item={item} showArrow />
              </li>
            ))}
          </motion.ul>
        )}
        {tab === 'news' && blogNews && blogNews.length > 0 && (
          <motion.ul
            key="news"
            initial={{ opacity: 0, y: '20px' }}
            animate={{ opacity: 1, y: '0px', transition: { duration: 0.5, ease: 'easeInOut' } }}
            exit={{ opacity: 0, y: '10px', transition: { ease: 'easeOut' } }}
            className="popup-blog-inner__list list-unstyled"
          >
            {blogNews.map((item) => (
              <li key={item.id ?? item.slug} className="popup-blog-inner__item">
                <BlogCard item={item} showArrow />
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </>
  );
}

export interface ServicesPopupProps {
  theme: HeaderTheme;
  blogArticles?: ArticleSummary[];
  blogNews?: ArticleSummary[];
  serviceTypes?: ServiceType[];
  additionalServicesResponse?: AdditionalServicesResponse;
}

export default function ServicesPopup({
  theme,
  blogArticles,
  blogNews,
  serviceTypes,
  additionalServicesResponse,
}: ServicesPopupProps) {
  const [activeTab, setActiveTab] = useState<'services' | 'blog' | null>(null);
  const servicesListRef = useRef<HTMLUListElement | null>(null);
  const blogInnerRef = useRef<HTMLDivElement | null>(null);
  const [device] = useDevice();
  const [heights, setHeights] = useState({ services: '0px', blog: '0px' });

  const isOpen = useIsServicesPopupOpened();
  const isBlogOpen = useIsBlogPopupOpened();
  const { openPopup, closePopup } = usePopups();

  const toggle = (name: 'services' | 'blog') => {
    if (isOpen) {
      if (name === activeTab) {
        setActiveTab(null);
        closePopup(POPUP_SERVICES);
      } else {
        setActiveTab(name);
      }
    } else {
      setActiveTab(name);
      openPopup(POPUP_SERVICES);
    }
  };

  useEffect(() => {
    if (!isOpen) setActiveTab(null);
  }, [isOpen]);

  useEffect(() => {
    const update = () => {
      if (device === 'vertical-tablet' || device === 'vertical-mobile') {
        setHeights({
          services: `${servicesListRef.current?.scrollHeight || 0}px`,
          blog: `${blogInnerRef.current?.scrollHeight || 0}px`,
        });
      }
    };
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, [device]);

  return (
    <>
      <Button
        geometryVariant="small"
        variant={theme === 'light' ? 'light' : 'default'}
        className={classNames('header__center-link js-header-item', {
          'is-active': activeTab === 'services',
        })}
        onClick={() => toggle('services')}
      >
        Services
        <span className="header__center-link-icon">
          <PlusIcon />
        </span>
      </Button>
      {((blogArticles && blogArticles.length > 0) || (blogNews && blogNews.length > 0)) && (
        <Button
          geometryVariant="small"
          variant={theme === 'light' ? 'light' : 'default'}
          className={classNames('header__center-link js-header-item', {
            'is-active': activeTab === 'blog',
          })}
          onClick={() => toggle('blog')}
        >
          Blog
          <span className="header__center-link-icon">
            <PlusIcon />
          </span>
        </Button>
      )}
      <Popup
        name={POPUP_SERVICES}
        className="services-popup"
        disableAutoClose={isBlogOpen}
        style={
          {
            '--content-height': activeTab === 'services' ? heights.services : heights.blog,
          } as React.CSSProperties
        }
      >
        <div className="services-popup__content-inner">
          <motion.div
            key="services"
            initial={{ opacity: 0 }}
            animate={
              activeTab === 'services'
                ? { opacity: 1, transition: { delay: 0.5 } }
                : { opacity: 0, transition: { delay: 0.5 } }
            }
            exit={{ opacity: 0, transition: { ease: 'easeOut', delay: 0.5 } }}
            className={classNames('services-popup__content-item', {
              'is-active': activeTab === 'services',
            })}
          >
            <ul ref={servicesListRef} className="popup-services-list list-unstyled">
              {serviceTypes &&
                serviceTypes.length > 0 &&
                serviceTypes.map((st, idx) => (
                  <li key={idx} className="popup-services-list__item">
                    <AppLink
                      href={`/services/${st.slug}`}
                      className="popup-services-item"
                      onClick={() => closePopup(POPUP_SERVICES)}
                    >
                      <div className="popup-services-item__left">
                        <div className="popup-services-item__num text-s">1-{idx + 1}</div>
                        <div className="popup-services-item__name text-xxl">{st.name}</div>
                      </div>
                      <div className="popup-services-item__right">
                        <div className="popup-services-item__descr text-s">{st.count_title}</div>
                        <div className="popup-services-item__count h5">{st.count}</div>
                      </div>
                      <Button
                        tag="div"
                        geometryVariant="arrow"
                        icon={<ArrowIcon />}
                        className="popup-services-item__btn"
                      />
                    </AppLink>
                  </li>
                ))}
              {additionalServicesResponse?.total && (
                <li className="popup-services-list__item">
                  <AppLink
                    href="/additional-services"
                    className="popup-services-item"
                    onClick={() => closePopup(POPUP_SERVICES)}
                  >
                    <div className="popup-services-item__left">
                      <div className="popup-services-item__num text-s">
                        1-{(serviceTypes?.length ?? 0) + 1}
                      </div>
                      <div className="popup-services-item__name text-xxl">Additional services</div>
                    </div>
                    <div className="popup-services-item__right">
                      <div className="popup-services-item__descr text-s">directions /</div>
                      <div className="popup-services-item__count h5">
                        {additionalServicesResponse.total}
                      </div>
                    </div>
                    <Button
                      tag="div"
                      geometryVariant="arrow"
                      icon={<ArrowIcon />}
                      className="popup-services-item__btn"
                    />
                  </AppLink>
                </li>
              )}
            </ul>
          </motion.div>
          {((blogArticles && blogArticles.length > 0) || (blogNews && blogNews.length > 0)) && (
            <motion.div
              key="blog"
              initial={{ opacity: 1 }}
              animate={
                activeTab === 'blog'
                  ? { opacity: 1, transition: { delay: 0.5 } }
                  : { opacity: 0, transition: { delay: 0.5 } }
              }
              exit={{ opacity: 0, transition: { ease: 'easeOut', delay: 0.5 } }}
              className={classNames('services-popup__content-item', {
                'is-active': activeTab === 'blog',
              })}
            >
              <div ref={blogInnerRef} className="popup-blog-inner">
                <BlogPopupTabs blogNews={blogNews} blogArticles={blogArticles} />
              </div>
            </motion.div>
          )}
        </div>
      </Popup>
    </>
  );
}
