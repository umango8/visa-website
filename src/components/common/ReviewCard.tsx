import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import classNames from 'classnames';
import { tp } from '@/lib/typograf';
import { padZero } from '@/lib/format';
import Responsive from '@/components/ui/Responsive';
import { PlayIcon } from '@/components/icons';
import { useIsomorphicLayoutEffect } from '@/hooks/useIsomorphicLayoutEffect';
import { useDevice } from '@/state/atoms';
import type { ReviewItem } from '@/types';

export interface ReviewCardProps {
  item: ReviewItem;
  textFull?: boolean;
}

export default function ReviewCard({ item, textFull }: ReviewCardProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [showPreview, setShowPreview] = useState(true);
  const [duration, setDuration] = useState('');
  const [orientation, setOrientation] = useState<'horizontal' | 'vertical'>('horizontal');
  const [isOpen, setIsOpen] = useState(false);
  const [isClamped, setIsClamped] = useState(false);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const textRef = useRef<HTMLDivElement | null>(null);
  const [device] = useDevice();

  const mediaType = item.audio ? 'audio' : item.video ? 'video' : 'text';

  useEffect(() => {
    if (mediaType !== 'video' || !videoRef.current) return;
    const vid = videoRef.current;
    if (!vid.dataset.src) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && vid.dataset.src) {
          vid.src = vid.dataset.src;
          vid.load();
          io.disconnect();
        }
      },
      { rootMargin: '1000px' }
    );
    io.observe(vid);
    return () => io.disconnect();
  }, [mediaType]);

  useEffect(() => {
    if (mediaType !== 'video' && mediaType !== 'audio') return;
    const el = mediaType === 'video' ? videoRef.current : audioRef.current;
    const onMeta = () => {
      if (!el) return;
      if (el.duration && Number.isFinite(el.duration)) {
        const secs = padZero(Math.floor(el.duration % 60));
        setDuration(`${Math.floor(el.duration / 60)}:${secs}`);
      }
      if (mediaType === 'video' && videoRef.current && videoRef.current.videoWidth < videoRef.current.videoHeight) {
        setOrientation('vertical');
      }
    };
    if (el) {
      if (el.readyState > 0) onMeta();
      else el.addEventListener('loadedmetadata', onMeta);
    }
    return () => el?.removeEventListener('loadedmetadata', onMeta);
  }, [mediaType]);

  useIsomorphicLayoutEffect(() => {
    if (!textRef.current) return;
    const maxLines = device === 'desktop' ? 6 : 4;
    const lineHeight = parseFloat(getComputedStyle(textRef.current).lineHeight);
    if (lineHeight && textRef.current.clientHeight > maxLines * lineHeight) {
      setIsClamped(true);
    }
  });

  const handleTogglePlay = () => {
    if (mediaType === 'video' && videoRef.current) {
      if (showPreview) setShowPreview(false);
      if (videoRef.current.paused) videoRef.current.play();
      else videoRef.current.pause();
    } else if (mediaType === 'audio' && audioRef.current) {
      setIsPlaying((prev) => !prev);
      if (audioRef.current.paused) audioRef.current.play();
      else audioRef.current.pause();
    }
  };

  return (
    <article
      className={classNames('about-review', {
        'about-review--vertical': orientation === 'vertical',
        'about-review--audio': item.audio,
        'about-review--text': item.text && !textFull,
        'about-review--text-full': item.text && textFull,
      })}
    >
      {mediaType === 'text' ? (
        textFull ? (
          <>
            <div className="about-review__left">
              {item.picture?.src && (
                <div className="about-review__man-inner-full">
                  <Responsive className="about-review__man-pic-full">
                    <Image
                      src={item.picture.src}
                      width={item.picture.width || 120}
                      height={item.picture.height || 120}
                      alt={item.name || ''}
                      sizes="(max-width: 767px) 60px, 10vw"
                    />
                  </Responsive>
                </div>
              )}
              <div className="about-review__text-full-info text-m">
                <div className="about-review__text-full-info-item">
                  <div className="about-review__name">{item.name}</div>
                  <div className="about-review__city">{tp(item.city)}</div>
                </div>
                <div className="about-review__text-full-info-item">
                  <div className="about-review__city">service:</div>
                  <div className="about-review__city">{tp(item.service)}</div>
                </div>
              </div>
            </div>
            <div className="about-review__text-full-content text-m">
              <div
                ref={textRef}
                className={classNames('about-review__text about-review__text--full', {
                  'is-open': isOpen,
                  'is-clamp': isClamped,
                })}
                dangerouslySetInnerHTML={{ __html: tp(item.text) }}
              />
              {!isOpen && isClamped && (
                <button
                  type="button"
                  className="about-review__text-link link"
                  onClick={() => setIsOpen(true)}
                >
                  Читать весь отзыв
                </button>
              )}
            </div>
          </>
        ) : (
          <>
            <div className="about-review__header">
              <div className="about-review__text-info text-m">
                <div className="about-review__text-info-item">
                  <div className="about-review__name">{item.name}</div>
                  <div className="about-review__city">{tp(item.city)}</div>
                </div>
                <div className="about-review__text-info-item">
                  <div className="about-review__city">service:</div>
                  <div className="about-review__city">{tp(item.service)}</div>
                </div>
              </div>
              {item.picture?.src && (
                <div className="about-review__man-inner">
                  <Responsive className="about-review__man-pic">
                    <Image
                      src={item.picture.src}
                      width={item.picture.width || 120}
                      height={item.picture.height || 120}
                      alt={item.name || ''}
                      sizes="(max-width: 767px) 60px, 10vw"
                    />
                  </Responsive>
                </div>
              )}
            </div>
            <div className="about-review__text-content text-m">
              <div
                ref={textRef}
                className={classNames('about-review__text', {
                  'is-open': isOpen,
                  'is-clamp': isClamped,
                })}
                dangerouslySetInnerHTML={{ __html: tp(item.text) }}
              />
              {!isOpen && isClamped && (
                <button
                  type="button"
                  className="about-review__text-link link"
                  onClick={() => setIsOpen(true)}
                >
                  Читать весь отзыв
                </button>
              )}
            </div>
          </>
        )
      ) : (
        <>
          {mediaType === 'video' && (
            <>
              {item.video_preview?.src && (
                <Image
                  src={item.video_preview.src}
                  width={item.video_preview.width || 400}
                  height={item.video_preview.height || 600}
                  alt={item.name || ''}
                  sizes="(max-width: 1025px) 75vw, 25vw"
                  className={classNames('about-review__video-preview responsive__item', {
                    'is-hide': !showPreview,
                  })}
                />
              )}
              <video
                ref={videoRef}
                data-src={item.video}
                className="about-review__video responsive__item lazy"
                playsInline
              />
            </>
          )}
          <div className="about-review__content">
            <div className="about-review__header">
              {mediaType === 'audio' && (
                <div className="about-review__man-inner">
                  {item.picture?.src && (
                    <Responsive className="about-review__man-pic">
                      <Image
                        src={item.picture.src}
                        width={item.picture.width || 120}
                        height={item.picture.height || 120}
                        alt={item.name || ''}
                        sizes="(max-width: 767px) 60px, 10vw"
                      />
                    </Responsive>
                  )}
                  <audio ref={audioRef} src={item.audio} className="visually-hidden" />
                </div>
              )}
              <div className="about-review__header-row">
                <div className="about-review__time text-m">{duration}</div>
                {duration && (
                  <button
                    type="button"
                    className={classNames('about-review__icon', { 'is-play': isPlaying })}
                    onClick={handleTogglePlay}
                  >
                    {item.video ? (
                      <PlayIcon />
                    ) : (
                      <svg width="18" height="11" viewBox="0 0 18 11" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path className="audio-line" d="M1 10V3" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
                        <path className="audio-line" d="M5 10V5" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
                        <path className="audio-line" d="M9 10L9 1" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
                        <path className="audio-line" d="M13 10V6" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
                        <path className="audio-line" d="M17 10V3" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
                      </svg>
                    )}
                  </button>
                )}
              </div>
            </div>
            <div className="about-review__bottom text-m">
              <div className="about-review__name">{item.name}</div>
              <div className="about-review__city">{tp(item.city)}</div>
            </div>
          </div>
        </>
      )}
    </article>
  );
}
