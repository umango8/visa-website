import React, { Fragment, useEffect, useRef, useState, type MouseEvent, type RefObject } from 'react';
import type { GetServerSideProps } from 'next';
import Image from 'next/image';
import { useRouter } from 'next/router';
import type { ParsedUrlQuery } from 'querystring';
import { useQuery } from '@tanstack/react-query';
import classNames from 'classnames';
import { AnimatePresence, motion } from 'framer-motion';
import PageWrapper from '@/components/common/PageWrapper';
import PreloaderGate from '@/components/common/PreloaderGate';
import PageHeader from '@/components/common/PageHeader';
import Tab from '@/components/ui/Tab';
import Select from '@/components/ui/Select';
import Button from '@/components/ui/Button';
import AppLink from '@/components/ui/AppLink';
import BlogCard from '@/components/common/BlogCard';
import Responsive from '@/components/ui/Responsive';
import { ArrowIcon, ClearIcon } from '@/components/icons';
import { ServicesListAnimation } from '@/hooks/usePageAnimations';
import { fetchArticles } from '@/lib/api';
import { formatBlogDateHtml } from '@/lib/format';
import { scrollToTarget } from '@/lib/lenis';
import { tp } from '@/lib/typograf';
import { POPUP_BLOG, useBlogSlug, usePopups } from '@/state/atoms';
import type { ArticleSummary, NamedItem, ServiceListItem, SharedPageProps } from '@/types';

const ARTICLES_PER_PAGE = 10;
const SORT_OPTIONS: NamedItem[] = [
  { id: 1, name: 'Date', value: 'date' },
  { id: 2, name: 'Popular', value: 'popular' },
];
const BANNER_TYPE_SLUGS: Record<string, string> = {
  виза: 'visa',
  гражданство: 'citizenship',
  внж: 'resident',
  'банковская карта': 'card',
};

const MotionButton = motion(Button);

function cleanQuery(obj: ParsedUrlQuery): ParsedUrlQuery {
  const out: ParsedUrlQuery = { ...obj };
  for (const k of Object.keys(out)) {
    const val = out[k];
    if (val === undefined || val === null || (Array.isArray(val) && val.length === 0)) {
      delete out[k];
    }
  }
  return out;
}

interface PaginationProps {
  totalPages: number;
  activePage: number;
  onClickHandler?: (page: number) => void;
}

function Pagination({ totalPages, activePage, onClickHandler }: PaginationProps) {
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1)
    .reduce<Array<{ ellipsis: boolean; targetPage: number }>>((acc, p) => {
      if (p === 1 || p === totalPages || (p >= activePage - 2 && p <= activePage + 2)) {
        acc.push({ ellipsis: false, targetPage: p });
      }
      return acc;
    }, [])
    .reduce<Array<{ ellipsis: boolean; targetPage: number }>>((acc, curr, idx, arr) => {
      if (idx !== 0 && curr.targetPage - arr[idx - 1].targetPage > 1) {
        acc.push({
          ellipsis: true,
          targetPage: Math.round((curr.targetPage + arr[idx - 1].targetPage) / 2),
        });
      }
      acc.push(curr);
      return acc;
    }, []);

  const handleClick = (e: MouseEvent<HTMLAnchorElement>, page: number) => {
    e.preventDefault();
    onClickHandler?.(page);
  };

  return (
    <div className="pagination text-m">
      <Button
        className={classNames('pagination-ctrl pagination-ctrl--prev', {
          'is-disabled': activePage === 1,
        })}
        tag={AppLink}
        href="/"
        geometryVariant="arrow"
        icon={<ArrowIcon />}
        aria-label="go to next"
        onClick={(e: MouseEvent<HTMLAnchorElement>) => handleClick(e, activePage - 1)}
      />
      {pages.map((p) =>
        p.ellipsis ? (
          <AppLink
            key={p.targetPage}
            href="/"
            className="pagination-link"
            aria-label={`${p.targetPage}`}
            onClick={(e) => handleClick(e, p.targetPage)}
          >
            ...
          </AppLink>
        ) : (
          <AppLink
            key={p.targetPage}
            href="/"
            className={classNames('pagination-link', {
              'pagination-link--active': p.targetPage == activePage,
            })}
            tabIndex={p.targetPage == activePage ? -1 : 0}
            onClick={(e) => handleClick(e, p.targetPage)}
          >
            {p.targetPage}
          </AppLink>
        )
      )}
      <Button
        className={classNames('pagination-ctrl pagination-ctrl--next', {
          'is-disabled': activePage == totalPages,
        })}
        tag={AppLink}
        href="/"
        geometryVariant="arrow"
        icon={<ArrowIcon />}
        aria-label="go to next"
        onClick={(e: MouseEvent<HTMLAnchorElement>) => handleClick(e, activePage + 1)}
      />
    </div>
  );
}

interface BlogFiltersProps {
  filterTypes?: NamedItem[];
  filterThemes?: NamedItem[];
  filterCountries?: NamedItem[];
  typeData?: string;
}

function BlogFilters({
  filterTypes,
  filterThemes,
  filterCountries,
  typeData,
}: BlogFiltersProps) {
  const router = useRouter();
  const [selectedCountry, setSelectedCountry] = useState<string | number | null>(null);
  const [selectedTheme, setSelectedTheme] = useState<string | number | null>(null);

  return (
    <div className="page-filters page-filters--blog js-services-content">
      {filterTypes && filterTypes.length > 0 && (
        <div className=" page-filters__left">
          <div className="page-filters__name text-m">Type:</div>
          <ul className="page-filters__list list-unstyled">
            {filterTypes.map((item, idx) => (
              <li key={idx} className="page-filters__item">
                <Tab
                  id={item.slug || String(idx)}
                  name="blog-type"
                  value={item.slug}
                  label={item.name}
                  count={item.count}
                  type="radio"
                  checked={item.slug === typeData}
                  onChange={() => {
                    router.push(
                      {
                        pathname: router.pathname,
                        query: { ...router.query, page: 1, type: item.slug },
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
      )}
      <div className="page-filters__right">
        {filterThemes && filterThemes.length > 0 && (
          <Select
            name="blog-theme"
            label="Subject"
            className="page-filters__select-item"
            items={filterThemes}
            variant="filter"
            installedIndex={filterThemes.findIndex((t) => t.value === selectedTheme)}
            onChangeHandler={(_, item) => {
              router.push(
                {
                  pathname: router.pathname,
                  query: { ...router.query, page: 1, theme: item.value },
                },
                undefined,
                { shallow: true }
              );
              setSelectedTheme(item.value ?? null);
            }}
          />
        )}
        {filterCountries && filterCountries.length > 0 && (
          <Select
            name="blog-country"
            label="Country"
            className="page-filters__select-item"
            items={filterCountries}
            installedIndex={filterCountries.findIndex((c) => c.value === selectedCountry)}
            variant="filter"
            onChangeHandler={(_, item) => {
              router.push(
                {
                  pathname: router.pathname,
                  query: { ...router.query, page: 1, country: item.value },
                },
                undefined,
                { shallow: true }
              );
              setSelectedCountry(item.value ?? null);
            }}
          />
        )}
        <AnimatePresence mode="wait">
          {(selectedTheme || selectedCountry) && (
            <MotionButton
              geometryVariant="circle-sm"
              variant="bordered"
              icon={<ClearIcon />}
              className="filters-clear"
              aria-label="Reset filters"
              onClick={() => {
                setSelectedCountry(null);
                setSelectedTheme(null);
                router.push(
                  {
                    pathname: router.pathname,
                    query: cleanQuery({
                      ...router.query,
                      page: '1',
                      theme: undefined,
                      country: undefined,
                    }),
                  },
                  undefined,
                  { shallow: true }
                );
              }}
            />
          )}
        </AnimatePresence>
        <Select
          name="blog-sort"
          label="Sort by"
          className="page-filters__select-item page-filters__select-item--sort"
          items={SORT_OPTIONS}
          variant="filter"
          placement="bottom-end"
          installedIndex={0}
          onChangeHandler={(_, item) => {
            router.push(
              { pathname: router.pathname, query: { ...router.query, page: 1, sort: item.value } },
              undefined,
              { shallow: true }
            );
          }}
        />
      </div>
    </div>
  );
}

interface BlogListProps {
  containerRef: RefObject<HTMLDivElement>;
  blogList?: ArticleSummary[];
  totalPagesAmount: number;
  page: number;
  serviceBanner?: ServiceListItem | null;
  onPaginationClick?: (page: number) => void;
}

function BlogList({
  containerRef,
  blogList = [],
  totalPagesAmount,
  page,
  serviceBanner,
  onPaginationClick,
}: BlogListProps) {
  const [, setBlogSlug] = useBlogSlug();
  const { openPopup } = usePopups();
  const mainItem = page === 1 ? blogList[0] : undefined;
  const restItems = page === 1 ? blogList.slice(1) : blogList;

  return (
    <div ref={containerRef} className="blog-container js-services-content">
      {mainItem && (
        <AppLink
          href={`/blog?article=${mainItem.slug}`}
          className="blog-container__main-item"
          onClick={(e) => {
            e.preventDefault();
            openPopup(POPUP_BLOG);
            setBlogSlug(mainItem.slug);
          }}
        >
          {mainItem.picture?.src && (
            <div className="blog-container__main-pic">
              <Image
                src={mainItem.picture.src}
                alt={mainItem.name}
                className="blog-container__main-image"
                fill
              />
            </div>
          )}
          <div className="blog-container__main-content">
            <div className="blog-container__main-header">
              <div
                className="blog-container__main-date popup-blog-item__date"
                dangerouslySetInnerHTML={{ __html: formatBlogDateHtml(1000 * mainItem.date) }}
              />
              <div className="blog-container__main-type text-s">{mainItem.type}</div>
              <div className="blog-container__main-tags">
                {mainItem.country && <span className="tag text-s">{mainItem.country}</span>}
                {mainItem.theme && <span className="tag text-s">{mainItem.theme}</span>}
              </div>
            </div>
            <div className="blog-container__main-title h5">{tp(mainItem.name)}</div>
          </div>
        </AppLink>
      )}
      <ul className="blog-container__list list-unstyled">
        {restItems.map((item, idx) => (
          <Fragment key={item.id ?? idx}>
            <li className="blog-container__list-item">
              <BlogCard item={item} textSize="text-xxl" />
            </li>
            {idx === 2 && (
              <li
                key="blog-banner"
                className={classNames('blog-container__list-item', {
                  'blog-container__list-item--banner': serviceBanner && page === 1,
                  'blog-container__list-item--space': !serviceBanner,
                })}
              >
                {serviceBanner &&
                  page === 1 &&
                  serviceBanner.type &&
                  Object.keys(BANNER_TYPE_SLUGS).includes(serviceBanner.type.toLowerCase()) && (
                    <AppLink
                      href={`/services/${BANNER_TYPE_SLUGS[serviceBanner.type.toLowerCase()]}/${serviceBanner.slug}`}
                      className="blog-container__list-banner blog-banner"
                    >
                      <div className="popup-blog-item__header text-xxxl">
                        <div className="text-s">{serviceBanner.type}</div>
                      </div>
                      {serviceBanner.picture?.src && (
                        <div className="popup-blog-item__pic-inner">
                          <Responsive className="popup-blog-item__pic">
                            <Image
                              src={serviceBanner.picture.src}
                              width={serviceBanner.picture.width}
                              height={serviceBanner.picture.height}
                              alt={serviceBanner.name}
                              className="popup-blog-item__image"
                              sizes="(max-width: 1024px) 50vw, 20vw"
                            />
                          </Responsive>
                        </div>
                      )}
                      <div className="popup-blog-item__bottom">
                        {serviceBanner.name && (
                          <div className="popup-blog-item__name h6">
                            <span className="popup-blog-item__name-text">
                              {tp(serviceBanner.name)}
                            </span>
                            <Button
                              tag="span"
                              geometryVariant="arrow"
                              icon={<ArrowIcon />}
                              className="popup-blog-item__name-btn"
                            />
                          </div>
                        )}
                      </div>
                    </AppLink>
                  )}
              </li>
            )}
            {((!serviceBanner && idx === 6 && page === 1) || (page > 1 && idx === 6)) && (
              <li
                key="blog-space"
                className="blog-container__list-item blog-container__list-item--space"
              />
            )}
          </Fragment>
        ))}
      </ul>
      {totalPagesAmount > 1 && (
        <div className="blog-container__pagination">
          <Pagination
            totalPages={totalPagesAmount}
            activePage={page}
            onClickHandler={(p) => onPaginationClick?.(p)}
          />
        </div>
      )}
      <div className="catalog-loader">
        <div className="catalog-loader__inner">
          <div className="loader" />
        </div>
      </div>
    </div>
  );
}

interface BlogQueryState {
  page?: number;
  article?: string;
}

interface BlogPageProps extends SharedPageProps {
  queryState?: BlogQueryState;
  title?: string;
  description?: string;
  total?: number;
  filterTypes?: NamedItem[];
  filterThemes?: NamedItem[];
  filterCountries?: NamedItem[];
  blogData?: ArticleSummary[];
  serviceBanner?: ServiceListItem | null;
}

export default function BlogPage(props: BlogPageProps) {
  const {
    breadcrumbs,
    queryState = {},
    title,
    description,
    total,
    filterTypes,
    filterThemes,
    filterCountries,
    blogData,
    serviceBanner,
  } = props;

  const router = useRouter();
  const [page, setPage] = useState<number>(queryState.page || 1);
  const [type, setType] = useState<string | undefined>(undefined);
  const [theme, setTheme] = useState<number | undefined>(undefined);
  const [country, setCountry] = useState<string | undefined>(undefined);
  const [sort, setSort] = useState<string>('date');
  const containerRef = useRef<HTMLDivElement>(null);
  const { openPopup } = usePopups();
  const [, setBlogSlug] = useBlogSlug();

  useEffect(() => {
    if (queryState.article) {
      openPopup(POPUP_BLOG);
      setBlogSlug(queryState.article);
    }
  }, [queryState, setBlogSlug, openPopup]);

  const { data, isFetching } = useQuery<ArticleSummary[] | undefined>({
    queryKey: [
      'blog',
      {
        count: page === 1 ? ARTICLES_PER_PAGE + 1 : ARTICLES_PER_PAGE,
        page,
        type,
        theme,
        country,
        sort,
      },
    ],
    queryFn: ({ signal }) =>
      fetchArticles({
        params: {
          count: page === 1 ? ARTICLES_PER_PAGE + 1 : ARTICLES_PER_PAGE,
          page,
          type,
          theme,
          country,
          sort,
        },
        signal,
      }).then((res) => res?.items),
    keepPreviousData: true,
    initialData: blogData,
  });

  const [blogList, setBlogList] = useState<ArticleSummary[]>(data ?? []);
  useEffect(() => {
    if (data && !isFetching) setBlogList(data);
  }, [data, isFetching]);

  useEffect(() => {
    setPage(Math.max(1, Number(router.query.page ?? 1)));
    if (
      typeof router.query.type === 'string' &&
      (router.query.type === 'article' || router.query.type === 'news')
    ) {
      setType(router.query.type);
    }
    if (typeof router.query.theme === 'string') setTheme(Number(router.query.theme));
    else if (router.query.theme === undefined) setTheme(undefined);
    if (typeof router.query.country === 'string') setCountry(router.query.country);
    else if (router.query.country === undefined) setCountry(undefined);
    if (
      typeof router.query.sort === 'string' &&
      (router.query.sort === 'date' || router.query.sort === 'popular')
    ) {
      setSort(router.query.sort);
    }
  }, [router.query]);

  const totalPages = Math.ceil((total || 0) / ARTICLES_PER_PAGE);

  return (
    <PageWrapper breadcrumbs={breadcrumbs}>
      <PreloaderGate>
        <ServicesListAnimation />
      </PreloaderGate>
      <div
        className={classNames('wrapper blog-section js-page-content js-header-theme-trigger', {
          'is-fetching': isFetching,
        })}
      >
        <PageHeader title={title} description={description} count={total} />
        <BlogFilters
          filterTypes={filterTypes}
          filterThemes={filterThemes}
          filterCountries={filterCountries}
          typeData={type}
        />
        <BlogList
          containerRef={containerRef}
          blogList={blogList}
          serviceBanner={serviceBanner}
          totalPagesAmount={totalPages}
          page={page}
          onPaginationClick={(p) => {
            if (containerRef.current) {
              scrollToTarget(containerRef.current.offsetTop - 100);
            }
            router.push(
              { pathname: router.pathname, query: { ...router.query, page: p } },
              undefined,
              { shallow: true }
            );
          }}
        />
      </div>
    </PageWrapper>
  );
}

export const getServerSideProps: GetServerSideProps<BlogPageProps> = async ({ query }) => {
  const defaultBlog = (await import('@/data/pages/blog.json')).default as BlogPageProps;
  const articleVariants = (await import('@/data/pages/blogArticlesBySlug.json'))
    .default as Record<string, BlogPageProps>;
  const articleSlug = typeof query?.article === 'string' ? query.article : '';
  const data =
    articleSlug && articleVariants[articleSlug] ? articleVariants[articleSlug] : defaultBlog;
  return {
    props: data,
  };
};
