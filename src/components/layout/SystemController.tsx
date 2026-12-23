import { useEffect } from 'react';
import { useDevice, useIsMenuOpened, useOpenedPopups, useScrollLock } from '@/state/atoms';

const NO_SCROLL_CLASS = 'no-scroll';

export default function SystemController(): null {
  const [, setDevice] = useDevice();
  const [scrollLock, setScrollLock] = useScrollLock();
  const openedPopups = useOpenedPopups();
  const isMenuOpen = useIsMenuOpened();

  useEffect(() => {
    if (isMenuOpen && window.matchMedia('(min-width: 768px)').matches) {
      setScrollLock(false);
    } else {
      setScrollLock(openedPopups.length > 0);
    }
  }, [isMenuOpen, setScrollLock, openedPopups.length]);

  useEffect(() => {
    if (scrollLock) {
      document.documentElement.classList.add(NO_SCROLL_CLASS);
      document.documentElement.style.overflow = 'hidden';
    } else {
      document.documentElement.classList.remove(NO_SCROLL_CLASS);
      document.documentElement.style.overflow = '';
    }
  }, [scrollLock]);

  useEffect(() => {
    const updateDevice = () => {
      switch (true) {
        case window.matchMedia('(max-width: 767px)').matches:
          setDevice('vertical-mobile');
          break;
        case window.matchMedia('(max-width: 900px) and (orientation: landscape)').matches:
          setDevice('horizontal-mobile');
          break;
        case window.matchMedia('(min-width: 768px) and (max-width: 1199px) and (orientation: portrait)').matches:
          setDevice('vertical-tablet');
          break;
        case window.matchMedia('(min-width: 768px) and (max-width: 1199px) and (orientation: landscape)').matches:
          setDevice('horizontal-tablet');
          break;
        default:
          setDevice('desktop');
      }
    };
    updateDevice();
    window.addEventListener('resize', updateDevice);
    return () => window.removeEventListener('resize', updateDevice);
  }, [setDevice]);

  return null;
}
