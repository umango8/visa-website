import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { useQuery } from '@tanstack/react-query';
import classNames from 'classnames';
import Popup from './Popup';
import Tab from '@/components/ui/Tab';
import Button from '@/components/ui/Button';
import ReviewCard from '@/components/common/ReviewCard';
import { fetchReviews } from '@/lib/api';
import { POPUP_REVIEWS, useIsReviewsPopupOpened } from '@/state/atoms';
import type { ReviewItem, ReviewsResponse } from '@/types';

export default function ReviewsPopup({ reviewsResponse }: { reviewsResponse?: ReviewsResponse }) {
  const router = useRouter();
  const isOpen = useIsReviewsPopupOpened();
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
  const [page, setPage] = useState(1);

  const { data, isFetching } = useQuery({
    queryKey: ['reviews', { count: 20, page, type: selectedTypes }],
    queryFn: () => fetchReviews({ params: { count: 20, page, type: selectedTypes } }),
    keepPreviousData: true,
    initialData: reviewsResponse,
  });

  const hasMore = 20 * page < (data?.total || 0);
  const [pages, setPages] = useState<ReviewsResponse[]>(data ? [data] : []);
  const items = pages.flatMap((p) => p?.items ?? []);

  useEffect(() => {
    if (data && !isFetching) {
      setPages((prev) => (page === 1 ? [data] : [...prev, data]));
    }
  }, [data, page, isFetching]);

  useEffect(() => {
    setPage(router.query.page ? Number(router.query.page) : 1);
  }, [router.query]);

  const grouped: Array<ReviewItem | ReviewItem[]> = [];
  for (let i = 0; i < items.length; i++) {
    if (
      i + 2 < items.length &&
      (items[i].video || items[i].audio) &&
      (items[i + 1].video || items[i + 1].audio) &&
      (items[i + 2].video || items[i + 2].audio)
    ) {
      grouped.push([items[i], items[i + 1], items[i + 2]]);
      i += 2;
    } else if (
      i + 1 < items.length &&
      (items[i].video || items[i].audio) &&
      (items[i + 1].video || items[i + 1].audio)
    ) {
      grouped.push([items[i], items[i + 1]]);
      i += 1;
    } else {
      grouped.push(items[i]);
    }
  }

  return (
    <Popup
      name={POPUP_REVIEWS}
      className={classNames('reviews-popup blog-popup', {
        'reviews-popup--opened': isOpen,
      })}
    >
      <div className="reviews-popup__inner">
        <h2 className="reviews-popup__title h7">Отзывы</h2>
        {data?.review_types && data.review_types.length > 0 && (
          <div className="reviews-popup__filters">
            <div className=" page-filters__left">
              <div className="page-filters__name text-m">Type:</div>
              <ul className="page-filters__list list-unstyled">
                {data.review_types.map((rt, idx) => (
                  <li key={idx} className="page-filters__item">
                    <Tab
                      id={`service-direction-${idx}`}
                      name="service-direction"
                      value={rt.value}
                      label={rt.name}
                      count={rt.count}
                      onChange={() => {
                        const next = selectedTypes.includes(rt.value)
                          ? selectedTypes.filter((v) => v !== rt.value)
                          : [...selectedTypes, rt.value];
                        setSelectedTypes(next);
                        router.push(
                          { pathname: router.pathname, query: { ...router.query, page: 1, type: next } },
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
        <div className="reviews-popup__list">
          {grouped.map((entry, idx) =>
            Array.isArray(entry) ? (
              <div key={`group-${idx}`} className="reviews-popup__item-blocks">
                {entry.map((item, j) => (
                  <div key={j} className="reviews-popup__item reviews-popup__item--card">
                    <ReviewCard item={item} textFull />
                  </div>
                ))}
              </div>
            ) : (
              <div key={idx} className="reviews-popup__item reviews-popup__item--text">
                <ReviewCard item={entry} textFull />
              </div>
            )
          )}
        </div>
        {hasMore && (
          <div className="services-load-more">
            <Button
              className="services-load-more__btn"
              disabled={isFetching}
              onClick={() => {
                router.push(
                  { pathname: router.pathname, query: { ...router.query, page: page + 1, type: selectedTypes } },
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
    </Popup>
  );
}
