import React, { useEffect, useRef, useState, type CSSProperties } from 'react';
import type { GetStaticPaths, GetStaticProps } from 'next';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import { useRouter } from 'next/router';
import classNames from 'classnames';
import { motion, useMotionValue, useTransform } from 'framer-motion';
import PageWrapper from '@/components/common/PageWrapper';
import PreloaderGate from '@/components/common/PreloaderGate';
import BackLink from '@/components/ui/BackLink';
import Button from '@/components/ui/Button';
import AppLink from '@/components/ui/AppLink';
import Reveal from '@/components/ui/Reveal';
import ServicesModal from '@/components/common/ServicesModal';
import SectionNumber from '@/components/common/SectionNumber';
import ParallaxFrame from '@/components/ui/ParallaxFrame';
import ShareWidget from '@/components/sections/service/ShareWidget';
import { ArrowIcon } from '@/components/icons';
import { ServiceDetailAnimation } from '@/hooks/usePageAnimations';
import { useIsomorphicLayoutEffect } from '@/hooks/useIsomorphicLayoutEffect';
import { useSplitReveal } from '@/hooks/useSplitReveal';
import { formatNumber, padZero } from '@/lib/format';
import { scrollToTarget } from '@/lib/lenis';
import { tp } from '@/lib/typograf';
import { POPUP_FEEDBACK, useFormServiceAndCountry, usePopups } from '@/state/atoms';
import serviceDetailsData from '@/data/pages/serviceDetails.json';
import type {
  AdditionalServiceItem,
  AdvantageItem,
  ArticleSummary,
  ImageAsset,
  ServiceDetail,
  ServiceListItem,
  ServiceVariant,
  SharedPageProps,
  UtpItem,
} from '@/types';

const ConditionsSection = dynamic(() => import('@/components/sections/service/ConditionsSection'));
const DocumentsSection = dynamic(() => import('@/components/sections/service/DocumentsSection'));
const ProcessSection = dynamic(() => import('@/components/sections/service/ProcessSection'));
const TestSection = dynamic(() => import('@/components/sections/service/TestSection'));
const PostsSlider = dynamic(() => import('@/components/common/PostsSlider'));
const OtherServicesSection = dynamic(
  () => import('@/components/sections/service/OtherServicesSection')
);
const FormSection = dynamic(() => import('@/components/sections/service/FormSection'));

interface DetailAnchor {
  name: string;
  slug: string;
}

const DETAIL_BLOCKS: DetailAnchor[] = [
  { name: 'Advantages', slug: 'advantages' },
  { name: 'Price', slug: 'price' },
  { name: 'Conditions', slug: 'conditions' },
  { name: 'Documents', slug: 'documents' },
  { name: 'Process', slug: 'process' },
];

interface ServiceIntroProps {
  serviceId?: number;
  countryId?: number;
  title: string;
  type?: string;
  description?: string;
  image?: ImageAsset | null;
  characteristics?: UtpItem[];
  tags?: string[];
  otherCountryServices?: ServiceListItem[];
}

function ServiceIntro({
  serviceId,
  countryId,
  title,
  type,
  description,
  image,
  characteristics,
  tags,
  otherCountryServices,
}: ServiceIntroProps) {
  const { openPopup } = usePopups();
  const [, setFormState] = useFormServiceAndCountry();
  const [shareUrl, setShareUrl] = useState('');
  const [anchors, setAnchors] = useState<DetailAnchor[]>([]);

  useEffect(() => {
    setShareUrl(window.location.href);
    setAnchors(DETAIL_BLOCKS.filter((b) => document.getElementById(b.slug)));
  }, []);

  return (
    <section className="intro-service js-page-content">
      <div className="intro-service__inner section-light js-header-theme-trigger" data-theme="light">
        <div className="intro-service__back js-service-back">
          <BackLink />
        </div>
        <ShareWidget
          className="intro-service__share"
          vk
          telegram
          whatsapp
          title={title}
          url={shareUrl}
        />
        <div className="intro-service__pic js-service-image">
          {image?.src && (
            <ParallaxFrame direction={1}>
              <Image
                src={image.src}
                alt={image.alt ?? title}
                fill
                className="intro-service__image"
                sizes="100vw"
              />
            </ParallaxFrame>
          )}
        </div>
        <div className="intro-service__content">
          {type && <div className="intro-service__type text-xxl js-service-text">{type}</div>}
          <h1 className="intro-service__title h2 js-service-title">{title}</h1>
          <Button
            className="intro-service__button js-service-content text-m"
            aria-label="открыть форму обратной связи"
            onClick={() => {
              setFormState({ serviceId: serviceId ?? -1, countryId: countryId ?? -1 });
              openPopup(POPUP_FEEDBACK);
            }}
          >
            Apply
          </Button>
        </div>
        {otherCountryServices && otherCountryServices.length > 0 && (
          <div className="intro-service__modal js-service-content">
            <ServicesModal items={otherCountryServices} title="Other services" />
          </div>
        )}
      </div>
      <div className="intro-service__info wrapper js-header-theme-trigger">
        <div className="intro-service__info-top">
          {characteristics && characteristics.length > 0 && (
            <Reveal>
              <ul className="intro-service__characteristics list-unstyled scroller-tablet">
                {characteristics.map((c, idx) => (
                  <li key={idx} className="visas-section__item-characteristic scroller-tablet__item">
                    <div className="visas-section__item-characteristic-label text-s">{c.name}</div>
                    <div className="visas-section__item-characteristic-value text-xxl ">
                      {tp(c.value)}
                    </div>
                  </li>
                ))}
              </ul>
            </Reveal>
          )}
          {description && (
            <Reveal>
              <div className="intro-service__descr">{tp(description)}</div>
            </Reveal>
          )}
        </div>
        <div className="intro-service__info-bottom">
          <Reveal>
            <div className="intro-service__links text-m">
              <ul className="intro-service__links-list list-unstyled scroller-tablet">
                {anchors.map((a, idx) => (
                  <li key={idx} className="intro-service__links-item scroller-tablet__item">
                    <AppLink
                      href={a.slug}
                      className="link intro-service__link-text"
                      onClick={(e) => {
                        e.preventDefault();
                        const target = document.getElementById(a.slug);
                        if (target) scrollToTarget(target);
                      }}
                    >
                      {a.name}
                    </AppLink>
                    {idx < anchors.length - 1 && (
                      <span className="intro-service__link-icon">
                        <ArrowIcon />
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          {tags && tags.length > 0 && (
            <Reveal>
              <div className="intro-service__tags scroller-tablet">
                {tags.map((tag, idx) => (
                  <div
                    key={idx}
                    className="intro-service__tags-item service-tag text-s scroller-tablet__item"
                  >
                    {tag}
                  </div>
                ))}
              </div>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}

interface AdvantagesBlockProps {
  allSections: HTMLElement[];
  title?: string;
  list?: AdvantageItem[];
  imagesList?: ImageAsset[];
}

function AdvantagesBlock({ allSections, title, list = [], imagesList }: AdvantagesBlockProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  useSplitReveal(titleRef);
  const containerRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const dragX = useMotionValue(0);
  const imgX = useTransform(dragX, (v) => -0.045 * v);

  useIsomorphicLayoutEffect(() => {
    if (listRef.current) {
      listRef.current.style.setProperty('--content-width', `${listRef.current.scrollWidth}px`);
    }
  }, []);

  const repeatedImages: ImageAsset[] = [];
  if (imagesList && imagesList.length > 0) {
    const needed = 2 * list.length;
    const loops = Math.ceil(needed / imagesList.length);
    for (let i = 0; i < loops; i++) repeatedImages.push(...imagesList);
  }
  const slicedImages = repeatedImages.slice(0, 2 * list.length);

  return (
    <section
      ref={sectionRef}
      id="advantages"
      className="info-section detail-section advantages-section wrapper js-section js-header-theme-trigger js-page-content"
    >
      <SectionNumber sectionRef={sectionRef} allSections={allSections} className="info-section__count" />
      <h2 ref={titleRef} className="info-section__title h4">
        {title ? tp(title) : 'Advantages'}
      </h2>
      {imagesList && imagesList.length > 0 ? (
        <div
          ref={containerRef}
          className="advantages-section__container cursor-slider js-cursor-slider"
        >
          <motion.div
            ref={listRef}
            className="advantages-section__list"
            drag="x"
            style={{ x: dragX }}
            dragConstraints={containerRef}
          >
            {list.map((item, idx) => (
              <div key={idx} className="advantages-section__item">
                <div className="advantages-section__card">
                  <div className="advantages-section__card-header">
                    <div className="advantages-section__card-name text-s">{tp(item.name)}</div>
                    {item.icons && item.icons.length > 0 && (
                      <div className="advantages-section__card-icons">
                        {item.icons.map((ic, icIdx) => (
                          <div key={icIdx} dangerouslySetInnerHTML={{ __html: ic.html }} />
                        ))}
                      </div>
                    )}
                  </div>
                  <div className="advantages-section__card-text text-xl">{tp(item.value)}</div>
                </div>
                <div className="advantages-section__item-images">
                  {slicedImages.slice(2 * idx, 2 * idx + 2).map((img, iIdx) => (
                    <div key={iIdx} className="advantages-section__item-pic-inner">
                      <div className="advantages-section__item-pic-responsive responsive">
                        <motion.div className="advantages-section__item-pic" style={{ x: imgX }}>
                          <Image
                            src={img.src}
                            alt=""
                            aria-hidden="true"
                            sizes="70vw"
                            className="advantages-section__item-image responsive__item"
                            fill
                            priority
                          />
                        </motion.div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      ) : (
        <div ref={containerRef} className="info-section__content">
          <ol className="info-section__list list-unstyled">
            {list.map((item, idx) => (
              <Reveal key={idx}>
                <li className="info-section__list-item">
                  <span className="info-section__document-count text-s">{padZero(idx + 1)} /</span>
                  <div className="info-section__document-name">{tp(item.name)}</div>
                  {item.value && (
                    <div className="info-section__document-descr text-m">{tp(item.value)}</div>
                  )}
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      )}
    </section>
  );
}

interface PriceBlockProps {
  serviceId?: number;
  countryId?: number;
  allSections: HTMLElement[];
  text?: string;
  list?: ServiceVariant[];
  serviceType: string;
}

function PriceBlock({
  serviceId,
  countryId,
  allSections,
  text,
  list = [],
  serviceType,
}: PriceBlockProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  useSplitReveal(titleRef);
  const { openPopup } = usePopups();
  const [, setFormState] = useFormServiceAndCountry();

  return (
    <section
      ref={sectionRef}
      id="price"
      className="info-section variants-section wrapper section-light js-section js-header-theme-trigger js-page-content"
      data-theme="light"
    >
      <SectionNumber sectionRef={sectionRef} allSections={allSections} className="info-section__count" />
      <h2 ref={titleRef} className="info-section__title h4">
        Price
        <br />
        of registration
      </h2>
      <div className="info-section__content">
        {text && (
          <Reveal>
            <div className="variants-section__descr" dangerouslySetInnerHTML={{ __html: tp(text) }} />
          </Reveal>
        )}
        {(serviceType === 'resident' || serviceType === 'citizenship') && (
          <div className="variants-section__info scroller-tablet">
            {list.map((v, idx) => (
              <Reveal key={idx}>
                <div
                  className={classNames('variants-section__info-item scroller-tablet__item', {
                    'variants-section__info-item--citizenship': serviceType === 'citizenship',
                  })}
                >
                  <div className="variants-section__info-label text-s">
                    {serviceType === 'citizenship' ? 'Price' : tp(v.name)}
                  </div>
                  <div
                    className={classNames('variants-section__info-value', {
                      'tex-xxl': list.length > 1,
                      h5: list.length === 1,
                    })}
                  >
                    {v.currency} {formatNumber(v.price ?? '')}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        )}
      </div>
      {(serviceType === 'visa' || serviceType === 'card' || serviceType === 'sengeskaia-viza') && (
        <div className="variants-section__cards">
          {list.map((v, idx) => (
            <Reveal key={idx}>
              <div className="variants-section__cards-item variant-card">
                <div className="variant-card__left">
                  {serviceType === 'visa' || serviceType === 'sengeskaia-viza' ? (
                    <h3 className="text-xxl">{tp(v.name)}</h3>
                  ) : (
                    <>
                      <div
                        className="variant-card__card-name"
                        style={{ '--color': v.color } as CSSProperties}
                      >
                        {v.pay_system && (
                          <span className="variant-card__card-pay">{v.pay_system}</span>
                        )}{' '}
                        {v.name}
                      </div>
                      {v.limit && v.limit.length > 0 && (
                        <div className="variant-card__limits">
                          <div className="variant-card__limits-title text-s">Суточные лимиты:</div>
                          <ul className="variant-card__limits-list list-unstyled">
                            {v.limit.map((l, lIdx) => (
                              <li key={lIdx} className="visas-section__item-characteristic">
                                <div className="visas-section__item-characteristic-label text-s">
                                  {tp(l.name)}
                                </div>
                                <div className="visas-section__item-characteristic-value text-xxl">
                                  {tp(l.value)}
                                </div>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </>
                  )}
                  <div className="variant-card__left-price-block">
                    {serviceType === 'card' ? (
                      v.prices && (
                        <>
                          <div className="variant-card__left-price-label text-s">price:</div>
                          <div className="variant-card__left-price-inner">
                            {v.prices.map((p, pIdx) => (
                              <div key={pIdx} className="variant-card__left-price">
                                <div className="h5">{p.name}</div>
                                {p.value && (
                                  <div className="text-m variant-card__left-price__description">
                                    {p.value}
                                  </div>
                                )}
                              </div>
                            ))}
                          </div>
                        </>
                      )
                    ) : (
                      <>
                        <div className="variant-card__left-price-label text-s">price:</div>
                        <div className="variant-card__left-price-inner">
                          <div className="variant-card__left-price h5">
                            {formatNumber(v.price ?? '')} {v.currency}
                          </div>
                          {v.price_additional && (
                            <div className="variant-card__left-price-add text-s">
                              {tp(v.price_additional)}
                            </div>
                          )}
                        </div>
                      </>
                    )}
                    <Button
                      className="variant-card__left-btn"
                      aria-label="открыть форму обратной связи"
                      onClick={() => {
                        setFormState({ serviceId: serviceId ?? -1, countryId: countryId ?? -1 });
                        openPopup(POPUP_FEEDBACK);
                      }}
                    >
                      Apply
                    </Button>
                  </div>
                </div>
                {v.composition && v.composition.length > 0 && (
                  <div className="variant-card__right">
                    <div className="variant-card__list-title text-s">
                      {serviceType === 'card' ? 'Benefits' : 'Included'}
                    </div>
                    <ul className="variant-card__composition-list list-unstyled">
                      {v.composition.map((c, cIdx) => (
                        <li
                          key={cIdx}
                          className={classNames('variant-card__composition-item text-m', {
                            'is-enter': c.compare === true,
                            'is-absent': c.compare === false,
                          })}
                        >
                          <div className="variant-card__composition-item-name">
                            {c.compare === true && (
                              <span className="variant-card__composition-item-icon" />
                            )}
                            {tp(c.name)}
                          </div>
                          {c.description && (
                            <div className="variant-card__composition-item-descr">
                              {tp(c.description)}
                            </div>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      )}
    </section>
  );
}

interface ServiceDetailPageProps extends SharedPageProps {
  typeService: string;
  service?: ServiceDetail;
  articles?: ArticleSummary[];
  otherCountryServices?: ServiceListItem[];
  otherServices?: ServiceListItem[];
  additionalServices?: AdditionalServiceItem[];
}

export default function ServiceDetailPage({
  breadcrumbs,
  typeService,
  service,
  articles,
  otherCountryServices,
  otherServices,
  additionalServices,
}: ServiceDetailPageProps) {
  const [allSections, setAllSections] = useState<HTMLElement[]>([]);
  const router = useRouter();

  useIsomorphicLayoutEffect(() => {
    setAllSections(Array.from(document.querySelectorAll<HTMLElement>('.js-section')));
  }, [router.pathname]);

  const advantageItems: AdvantageItem[] = [];
  if (service?.advantages) {
    for (const k of Object.keys(service.advantages)) {
      if (!isNaN(Number(k))) {
        const entry = service.advantages[k];
        if (entry && !Array.isArray(entry)) {
          advantageItems.push(entry);
        }
      }
    }
  }

  if (!service) return null;

  return (
    <PageWrapper breadcrumbs={breadcrumbs}>
      <PreloaderGate>
        <ServiceDetailAnimation />
      </PreloaderGate>
      <div className="services-block">
        <ServiceIntro
          serviceId={service.service_id}
          countryId={service.country_id}
          title={service.name}
          type={service.type}
          description={service.description}
          characteristics={service.utp}
          tags={service.tags}
          image={service.picture}
          otherCountryServices={otherCountryServices}
        />
        {service.advantages && (
          <AdvantagesBlock
            allSections={allSections}
            title={service.advantage_title}
            list={advantageItems}
            imagesList={service.advantages.pictures}
          />
        )}
        {service.variants && service.variants.length > 0 && (
          <PriceBlock
            serviceId={service.service_id}
            countryId={service.country_id}
            allSections={allSections}
            serviceType={typeService}
            text={service.cost_text}
            list={service.variants}
          />
        )}
        {service.condition && (
          <ConditionsSection allSections={allSections} condition={service.condition} />
        )}
        {service.documents && service.documents.length > 0 && (
          <DocumentsSection allSections={allSections} list={service.documents} />
        )}
        {service.process && service.process.items?.length > 0 && (
          <ProcessSection
            allSections={allSections}
            cards={service.process.items}
            image={service.process.picture}
          />
        )}
        {service.test_title && service.test_image?.src && (
          <TestSection
            title={service.test_title}
            description={service.test_description}
            image={service.test_image}
          />
        )}
        {articles && articles.length > 0 && (
          <section className="detail-section">
            <PostsSlider posts={articles} />
          </section>
        )}
        {otherServices && otherServices.length > 0 && (
          <OtherServicesSection
            list={otherServices.slice(0, 2)}
            type={typeService}
            className="detail-section"
          />
        )}
        <FormSection
          serviceId={service.service_id}
          countryId={service.country_id}
          title={service.request_description}
          image={service.request_image}
          additionalServices={additionalServices}
        />
      </div>
    </PageWrapper>
  );
}

const typedServiceDetailsData = serviceDetailsData as unknown as Record<
  string,
  ServiceDetailPageProps
>;

export const getStaticPaths: GetStaticPaths = async () => {
  const paths = Object.keys(typedServiceDetailsData).map((key) => {
    const [service_type, id] = key.split('/');
    return { params: { service_type, id } };
  });
  return { paths, fallback: false };
};

export const getStaticProps: GetStaticProps<ServiceDetailPageProps> = async ({ params }) => {
  const serviceType = typeof params?.service_type === 'string' ? params.service_type : '';
  const id = typeof params?.id === 'string' ? params.id : '';
  const key = `${serviceType}/${id}`;
  const data = typedServiceDetailsData[key];
  if (!data) return { notFound: true };
  return { props: data };
};
