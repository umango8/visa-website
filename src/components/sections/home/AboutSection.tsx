import React, { Fragment, useRef, useState, type CSSProperties } from 'react';
import Image from 'next/image';
import classNames from 'classnames';
import {
  autoUpdate,
  flip,
  FloatingPortal,
  offset,
  shift,
  useDismiss,
  useFloating,
  useHover,
  useInteractions,
  useRole,
} from '@floating-ui/react';
import SectionHeader from '@/components/common/SectionHeader';
import Responsive from '@/components/ui/Responsive';
import Button from '@/components/ui/Button';
import Reveal from '@/components/ui/Reveal';
import { GlobeIcon, PlaneIcon } from '@/components/icons';
import { useSplitReveal } from '@/hooks/useSplitReveal';
import { tp } from '@/lib/typograf';
import type { AdvantageItem, IconItem, ImageAsset } from '@/types';

interface CharacteristicChipProps {
  name: string;
  description?: string;
  icons?: IconItem[];
  style?: CSSProperties;
}

function CharacteristicChip({ name, description, icons, style }: CharacteristicChipProps) {
  const [open, setOpen] = useState(false);

  const { refs, floatingStyles, context } = useFloating({
    open,
    onOpenChange: setOpen,
    whileElementsMounted: autoUpdate,
    middleware: [
      flip({ fallbackAxisSideDirection: 'start' }),
      shift(),
      offset(({ rects }) => -rects.reference.height / 2 - rects.floating.height / 2),
    ],
  });

  const dismiss = useDismiss(context);
  const hover = useHover(context);
  const role = useRole(context, { role: 'tooltip' });
  const { getReferenceProps, getFloatingProps } = useInteractions([dismiss, hover, role]);

  return (
    <div className="about-section__characteristic clip-item" style={style}>
      <Button
        className={classNames('text-s', { 'is-active': open })}
        variant="bordered"
        ref={refs.setReference}
        {...getReferenceProps()}
      >
        {name}
      </Button>
      <FloatingPortal>
        <div
          className={classNames('about-section__popup', { 'is-open': open })}
          ref={refs.setFloating}
          style={floatingStyles}
          {...getFloatingProps()}
        >
          <div className="about-section__popup-inner js-about-popup">
            <div className="about-section__popup-header">
              {name && (
                <div className="clip-inner">
                  <div className="about-section__popup-name text-s">{tp(name)}</div>
                </div>
              )}
              {icons && (
                <div className="about-section__popup-icons">
                  <div className="about-section__popup-icons-inner">
                    {icons.map((ic, idx) => (
                      <div
                        key={idx}
                        className="about-section__popup-icon"
                        dangerouslySetInnerHTML={{ __html: ic.html }}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>
            {description && (
              <div className="about-section__popup-text text-xl">{tp(description)}</div>
            )}
          </div>
        </div>
      </FloatingPortal>
    </div>
  );
}

export interface AboutSectionProps {
  allSections: HTMLElement[];
  title?: string;
  description?: string;
  count?: number;
  subtitle?: string;
  text?: string;
  textFull?: string;
  image?: ImageAsset | null;
  characteristics?: AdvantageItem[];
}

export default function AboutSection({
  allSections,
  title,
  description,
  count,
  subtitle,
  text,
  textFull,
  image,
  characteristics,
}: AboutSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  useSplitReveal(textRef);

  return (
    <section
      ref={sectionRef}
      className="about-section wrapper section-light js-section js-header-theme-trigger js-page-content"
      data-theme="light"
    >
      <SectionHeader
        sectionRef={sectionRef}
        allSections={allSections}
        title={title}
        description={description}
        count={count}
        linkText="in the team"
        slug="/about/"
      />
      <div className="about-section__inner">
        {image?.src && (
          <Reveal type="custom">
            <div className="about-section__pic-inner">
              <Responsive className="about-section__pic">
                <Image
                  src={image.src}
                  width={image.width}
                  height={image.height}
                  alt={title ?? 'about'}
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="about-section__image"
                />
              </Responsive>
            </div>
          </Reveal>
        )}
        <div className="about-section__content">
          {subtitle && (
            <Reveal type="clip">
              <div className="about-section__subtitle clip-inner">
                <div className="text-l clip-item">{tp(subtitle)}</div>
              </div>
            </Reveal>
          )}
          <div className="about-section__content-center">
            {text && (
              <div className="about-section__text h3" ref={textRef}>
                {tp(text)}
              </div>
            )}
            {characteristics && characteristics.length > 0 && (
              <div className="about-section__characteristics">
                {characteristics.map((item, idx) => (
                  <Fragment key={idx}>
                    <Reveal type="clip">
                      <div className="clip-inner">
                        <CharacteristicChip
                          name={item.name}
                          description={item.description}
                          icons={item.icons}
                          style={{ transitionDelay: `${0.1 * idx}s` }}
                        />
                      </div>
                    </Reveal>
                    {idx === 0 && (
                      <Reveal type="clip">
                        <div className="clip-inner">
                          <div className="about-section__characteristic about-section__characteristic--icon clip-item">
                            <PlaneIcon />
                          </div>
                        </div>
                      </Reveal>
                    )}
                  </Fragment>
                ))}
                <Reveal type="clip">
                  <div className="clip-inner">
                    <div
                      className="about-section__characteristic about-section__characteristic--icon clip-item"
                      style={{ transitionDelay: `${0.1 * characteristics.length}s` }}
                    >
                      <GlobeIcon />
                    </div>
                  </div>
                </Reveal>
              </div>
            )}
          </div>
          {textFull && (
            <Reveal>
              <div className="about-section__full-text text-m">{tp(textFull)}</div>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}
