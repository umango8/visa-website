import React, { useEffect, useState } from 'react';
import type { GetStaticPaths, GetStaticProps } from 'next';
import Image from 'next/image';
import { useRouter } from 'next/router';
import { useQuery } from '@tanstack/react-query';
import classNames from 'classnames';
import PageWrapper from '@/components/common/PageWrapper';
import PreloaderGate from '@/components/common/PreloaderGate';
import PageHeader from '@/components/common/PageHeader';
import Tab from '@/components/ui/Tab';
import Button from '@/components/ui/Button';
import AppLink from '@/components/ui/AppLink';
import Responsive from '@/components/ui/Responsive';
import PostsSlider from '@/components/common/PostsSlider';
import { ArrowIcon } from '@/components/icons';
import { ServicesListAnimation } from '@/hooks/usePageAnimations';
import { fetchServices } from '@/lib/api';
import { tp } from '@/lib/typograf';
import serviceTypesData from '@/data/pages/serviceTypes.json';
import type { ArticleSummary, ServiceListItem, ServicesResponse, SharedPageProps } from '@/types';

interface ServiceGroupByLetter {
  letter: string;
  items: ServiceListItem[];
}

function GroupedServices({
  grouppedItems = [],
  typeService,
}: {
  grouppedItems?: ServiceGroupByLetter[];
  typeService: string;
}) {
  return (
    <div className="services-inner">
      <div className="catalog-loader">
        <div className="catalog-loader__inner">
          <div className="loader" />
        </div>
      </div>
      {grouppedItems.map((group, gIdx) => (
        <div key={gIdx} className="services-inner__group-item">
          <div className="services-inner__letter text-m">{group.letter}</div>
          <ul className="services-inner__list list-unstyled">
            {group.items.map((item) => (
              <li key={item.id ?? item.slug} className="services-inner__item">
                <AppLink href={`/services/${typeService}/${item.slug}`} className="services-item">
                  {item.picture?.src && (
                    <div className="services-item__pic">
                      <Responsive className="services-item__pic-inner">
                        <Image
                          src={item.picture.src}
                          width={146}
                          height={198}
                          alt={item.name || ''}
                          className="services-item__image"
                          sizes="(max-width: 1024px) 80vw, 40vw"
                        />
                      </Responsive>
                    </div>
                  )}
                  <div className="services-item__name h6">{item.name}</div>
                  <div className="services-item__characteristics">
                    {item.utp &&
                      item.utp.length > 0 &&
                      item.utp.map((u, uIdx) => (
                        <div key={uIdx} className="visas-section__item-characteristic">
                          <div className="visas-section__item-characteristic-label text-s">
                            {u.name}:
                          </div>
                          <div className="clip-inner">
                            <div className="visas-section__item-characteristic-value text-xxl ">
                              {tp(u.value)}
                            </div>
                          </div>
                        </div>
                      ))}
                  </div>
                  <Button
                    tag="div"
                    geometryVariant="arrow"
                    icon={<ArrowIcon />}
                    className="services-item__btn"
                  />
                </AppLink>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

interface ServiceTypeQueryState {
  page?: number;
  world?: string;
}

interface ServiceTypePageProps extends SharedPageProps {
  queryState?: ServiceTypeQueryState;
  typeService: string;
  serviceResponse?: ServicesResponse;
  posts?: ArticleSummary[];
}

export default function ServiceTypePage(props: ServiceTypePageProps) {
  const router = useRouter();
  const { breadcrumbs, queryState = {}, typeService, serviceResponse, posts } = props;

  const [page, setPage] = useState<number>(queryState.page || 1);
  const [world, setWorld] = useState<string>(queryState.world || '');

  const { data, isFetching } = useQuery<ServicesResponse | undefined>({
    queryKey: ['services', { type: typeService, count: 10, page, world }],
    queryFn: ({ signal }) =>
      fetchServices({ params: { type: typeService, count: 10, page, world }, signal }),
    keepPreviousData: true,
    initialData: serviceResponse,
  });

  useEffect(() => {
    if (!isFetching) {
      document.documentElement.dispatchEvent(new Event('update-services'));
    }
  }, [isFetching]);

  const hasMore = 10 * page < (data?.total || 0);
  const [pages, setPages] = useState<ServicesResponse[]>(data ? [data] : []);
  const items = pages.flatMap((p) => p?.items ?? []);

  useEffect(() => {
    if (data && !isFetching) {
      setPages((prev) => (page === 1 ? [data] : [...prev, data]));
    }
  }, [data, page, isFetching]);

  useEffect(() => {
    setPage(router.query.page ? Number(router.query.page) : 1);
    setWorld(typeof router.query.world === 'string' ? router.query.world : '');
  }, [router.query]);

  const grouped: ServiceGroupByLetter[] = [];
  items.forEach((item) => {
    const letter = item.name.charAt(0).toUpperCase();
    const existing = grouped.find((g) => g.letter === letter);
    if (existing) existing.items.push(item);
    else grouped.push({ letter, items: [item] });
  });

  return (
    <PageWrapper breadcrumbs={breadcrumbs}>
      <PreloaderGate>
        <ServicesListAnimation />
      </PreloaderGate>
      <div
        className={classNames('wrapper services-block js-page-content js-header-theme-trigger', {
          'is-fetching': isFetching,
        })}
      >
        <PageHeader
          title={serviceResponse?.name}
          description={serviceResponse?.description}
          count={serviceResponse?.total}
        />
        {serviceResponse?.filter && serviceResponse.filter.length > 0 && (
          <div className="page-filters js-services-content">
            <div className="page-filters__inner">
              <div className="page-filters__name text-m">Destination:</div>
              <ul className="page-filters__list list-unstyled">
                {serviceResponse.filter.map((f, idx) => (
                  <li key={idx} className="page-filters__item">
                    <Tab
                      id={`service-direction-${idx}`}
                      name="service-direction"
                      value={f.slug}
                      label={f.name}
                      count={f.count}
                      type="radio"
                      checked={f.slug === world}
                      onChange={() => {
                        router.push(
                          {
                            pathname: router.pathname,
                            query: { service_type: router.query.service_type, world: f.slug },
                          },
                          undefined,
                          { shallow: true }
                        );
                      }}
                    />
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
        <div className="services-content js-services-content">
          {grouped.length > 0 && (
            <GroupedServices grouppedItems={grouped} typeService={typeService} />
          )}
          {hasMore && (
            <div className="services-load-more">
              <Button
                className="services-load-more__btn"
                disabled={isFetching}
                onClick={() => {
                  router.push(
                    { pathname: router.pathname, query: { ...router.query, page: page + 1, world } },
                    undefined,
                    { shallow: true }
                  );
                }}
              >
                Загрузить ещё
              </Button>
            </div>
          )}
        </div>
        {posts && posts.length > 0 && (
          <div className="services-others">
            <PostsSlider posts={posts} />
          </div>
        )}
      </div>
    </PageWrapper>
  );
}

const typedServiceTypesData = serviceTypesData as Record<string, ServiceTypePageProps>;

export const getStaticPaths: GetStaticPaths = async () => {
  const paths = Object.keys(typedServiceTypesData).map((service_type) => ({
    params: { service_type },
  }));
  return { paths, fallback: false };
};

export const getStaticProps: GetStaticProps<ServiceTypePageProps> = async ({ params }) => {
  const serviceType = typeof params?.service_type === 'string' ? params.service_type : '';
  const data = typedServiceTypesData[serviceType];
  if (!data) return { notFound: true };
  return { props: data };
};
