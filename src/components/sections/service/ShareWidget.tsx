import React, { useEffect, useRef, useState } from 'react';
import classNames from 'classnames';
import { motion } from 'framer-motion';
import Button from '@/components/ui/Button';
import { ShareIcon, TelegramIcon, VkIcon, WhatsappIcon } from '@/components/icons';
import { useOnClickOutside } from '@/hooks/useOnClickOutside';
import { useDevice } from '@/state/atoms';

type ShareNetwork = 'telegram' | 'whatsapp' | 'vk';

const POPUP_FEATURES =
  'scrollbars=0, resizable=1, menubar=0, left=100, top=100, width=550, height=440, toolbar=0, status=0';

const shareActions: Record<ShareNetwork, (url: string) => void> = {
  telegram: (url) => {
    const u = new URLSearchParams({ url, text: document.title }).toString();
    window.open(`https://t.me/share/url?${u}`, '_blank', POPUP_FEATURES);
  },
  whatsapp: (url) => {
    const u = new URLSearchParams({ text: `${document.title} ${url}` }).toString();
    window.open(`https://api.whatsapp.com/send?${u}`, '_blank', POPUP_FEATURES);
  },
  vk: (url) => {
    const title = document.title.length > 80 ? `${document.title.slice(0, 80)}...` : document.title;
    const u = new URLSearchParams({ url, title, noparse: 'true' }).toString();
    window.open(`https://vk.com/share.php?${u}`, '_blank', POPUP_FEATURES);
  },
};

const iconMap: Record<ShareNetwork, () => React.ReactElement> = {
  telegram: () => <TelegramIcon color="#232323" />,
  whatsapp: () => <WhatsappIcon color="#232323" />,
  vk: () => <VkIcon />,
};

export interface ShareWidgetProps {
  telegram?: boolean;
  whatsapp?: boolean;
  vk?: boolean;
  native?: boolean;
  title?: string;
  url: string;
  className?: string;
}

export default function ShareWidget({
  telegram = false,
  whatsapp = false,
  vk = false,
  native = false,
  title,
  url,
  className,
}: ShareWidgetProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const [device] = useDevice();

  const items: Array<{ name: ShareNetwork; value: boolean }> = [
    { name: 'telegram', value: telegram },
    { name: 'whatsapp', value: whatsapp },
    { name: 'vk', value: vk },
  ].filter((x): x is { name: ShareNetwork; value: boolean } => x.value);

  useEffect(() => {
    const onScroll = () => {
      if (open) setOpen(false);
    };
    document.addEventListener('scroll', onScroll);
    return () => document.removeEventListener('scroll', onScroll);
  }, [open]);

  useOnClickOutside(ref, () => setOpen(false));

  const canNative =
    native && typeof navigator !== 'undefined' && 'share' in navigator && device !== 'desktop';

  return (
    <div ref={ref} className={classNames(className, 'web-share')}>
      <Button
        geometryVariant="circle"
        variant="bordered"
        icon={<ShareIcon />}
        className={classNames('web-share__icon', { 'is-active': open })}
        aria-label="открыть список соц.сетей"
        onClick={async () => {
          if (canNative) {
            await navigator.share({ text: '', title, url });
            return;
          }
          setOpen((prev) => !prev);
        }}
      />
      <motion.div
        initial={{ opacity: 0 }}
        variants={{
          opened: { pointerEvents: 'auto', opacity: 1, transition: { duration: 0.4 } },
          closed: { pointerEvents: 'none', opacity: 0, transition: { duration: 0.4 } },
        }}
        animate={open ? 'opened' : 'closed'}
        className="web-share__inner"
      >
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          variants={{
            opened: { opacity: 1, y: 0, transition: { duration: 0.25, delay: 0.2 } },
            closed: { opacity: 0, y: 10, transition: { duration: 0.25, delay: 0 } },
          }}
          animate={open ? 'opened' : 'closed'}
          className="web-share__title text-s"
        >
          Share
          <br />
          on social networks
        </motion.div>
        <ul className="web-share__list list-unstyled">
          {items.map((item, idx) => {
            const Icon = iconMap[item.name];
            return (
              <motion.li
                key={item.name}
                initial={{ opacity: 0, y: 10 }}
                variants={{
                  opened: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.25, delay: 0.2 + 0.05 * idx },
                  },
                  closed: { opacity: 0, y: 10, transition: { duration: 0.25, delay: 0 } },
                }}
                animate={open ? 'opened' : 'closed'}
              >
                <Button
                  className="web-share__button"
                  onClick={() => shareActions[item.name](url)}
                  icon={<Icon />}
                  geometryVariant="circle"
                  aria-label={`share in ${item.name}`}
                />
              </motion.li>
            );
          })}
        </ul>
      </motion.div>
    </div>
  );
}
