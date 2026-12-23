import 'lenis/dist/lenis.css';
import '@/styles/globals.css';
import React, { Suspense, useEffect, useRef, useState, type ReactNode } from 'react';
import type { AppProps } from 'next/app';
import dynamic from 'next/dynamic';
import { useRouter } from 'next/router';
import { RecoilEnv, RecoilRoot } from 'recoil';
import { Hydrate, QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { AnimatePresence } from 'framer-motion';
import debounce from 'lodash.debounce';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Cursor from '@/components/layout/Cursor';
import Preloader from '@/components/layout/Preloader';
import MetaHead from '@/components/layout/MetaHead';
import SystemController from '@/components/layout/SystemController';
import FeedbackPopup from '@/components/popups/FeedbackPopup';
import OrderPopup from '@/components/popups/OrderPopup';
import BlogPopup from '@/components/popups/BlogPopup';
import AdditionalServicePopup from '@/components/popups/AdditionalServicePopup';
import { stripHash, stripQuery } from '@/lib/format';
import { scrollToTopImmediate } from '@/lib/lenis';
import { viewport } from '@/lib/viewport';
import { usePageTransition } from '@/state/atoms';
import type { SharedPageProps } from '@/types';

RecoilEnv.RECOIL_DUPLICATE_ATOM_KEY_CHECKING_ENABLED = false;

const CookiesAgreement = dynamic(() => import('@/components/layout/CookiesAgreement'), {
  ssr: false,
});

const SmoothScroll = dynamic(() => import('@/components/layout/SmoothScroll'), {
  ssr: false,
});

function usePrevious<T>(value: T): T | undefined {
  const ref = useRef<T | undefined>(undefined);
  useEffect(() => {
    ref.current = value;
  }, [value]);
  return ref.current;
}

interface PageTransitionWrapperProps {
  pageProps: SharedPageProps;
  children: ReactNode;
}

function PageTransitionWrapper({ pageProps, children }: PageTransitionWrapperProps) {
  const prevBodyClass = usePrevious(pageProps.bodyClass);
  const [{ mode }] = usePageTransition();

  return (
    <AnimatePresence
      mode={mode}
      onExitComplete={() => {
        if (prevBodyClass) {
          document.documentElement.classList.remove(...prevBodyClass.split(' ').filter(Boolean));
        }
        if (pageProps.bodyClass) {
          document.documentElement.classList.add(...pageProps.bodyClass.split(' ').filter(Boolean));
        }
        scrollToTopImmediate();
        setTimeout(() => {
          document.dispatchEvent(new Event('new-page-ready'));
        }, 500);
      }}
    >
      {children}
    </AnimatePresence>
  );
}

export default function App({ Component, pageProps }: AppProps<SharedPageProps>) {
  const router = useRouter();
  const prevBodyClass = usePrevious(pageProps.bodyClass);
  const cookieRef = useRef<HTMLDivElement>(null);
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            refetchOnMount: false,
            refetchOnWindowFocus: false,
          },
        },
      })
  );

  useEffect(() => {
    document.documentElement.classList.add('js-ready');
    document.documentElement.classList.replace('no-js', 'js');

    const staticVh = 0.01 * viewport.height;
    let lastWidth = viewport.height;
    document.documentElement.style.setProperty('--vh-static', `${staticVh}px`);

    const updateVh = () => {
      const currentVh = 0.01 * viewport.height;
      document.documentElement.style.setProperty('--vh', `${staticVh}px`);
      if (Math.abs(lastWidth - window.innerWidth) > 10) {
        lastWidth = window.innerWidth;
        if (currentVh > staticVh) {
          document.documentElement.style.setProperty('--vh-static', `${currentVh}px`);
        }
      }
    };
    updateVh();
    const debouncedVh = debounce(updateVh, 50);
    window.addEventListener('resize', debouncedVh);
    window.addEventListener('orientationchange', debouncedVh);

    const outer = document.createElement('div');
    outer.id = 'scrollbar-width--outer';
    outer.style.cssText =
      'z-index:-9999;position:absolute;visibility:hidden;width:100px;margin-left:-100px;overflow:scroll;';
    document.body.appendChild(outer);
    const inner = document.createElement('div');
    inner.id = 'scrollbar-width--inner';
    inner.style.width = '100%';
    outer.appendChild(inner);

    let lastSbWidth = 0;
    const updateScrollbar = () => {
      const w = 100 - inner.offsetWidth;
      if (lastSbWidth !== w) {
        document.documentElement.style.setProperty('--scrollbar-width', `${w}px`);
        lastSbWidth = w;
      }
    };
    const updateActualScrollbar = () => {
      const diff = window.innerWidth - document.documentElement.offsetWidth;
      document.documentElement.style.setProperty(
        '--actual-scrollbar-width',
        `${diff > 1 ? diff : 0}px`
      );
    };

    updateScrollbar();
    updateActualScrollbar();
    window.addEventListener('resize', updateScrollbar);
    const ro = window.ResizeObserver ? new ResizeObserver(updateActualScrollbar) : null;
    if (ro) ro.observe(document.documentElement);
    else window.addEventListener('resize', updateActualScrollbar);

    return () => {
      window.removeEventListener('resize', debouncedVh);
      window.removeEventListener('orientationchange', debouncedVh);
      debouncedVh.cancel?.();
      window.removeEventListener('resize', updateScrollbar);
      if (ro) ro.disconnect();
      else window.removeEventListener('resize', updateActualScrollbar);
      outer.remove();
    };
  }, []);

  useEffect(() => {
    const syncBodyClass = () => {
      if (prevBodyClass) {
        document.documentElement.classList.remove(...prevBodyClass.split(' ').filter(Boolean));
      }
      if (pageProps.bodyClass) {
        document.documentElement.classList.add(...pageProps.bodyClass.split(' ').filter(Boolean));
      }
    };
    syncBodyClass();
    document.addEventListener('new-page-ready', syncBodyClass);
    return () => document.removeEventListener('new-page-ready', syncBodyClass);
  }, [pageProps.bodyClass, prevBodyClass]);

  useEffect(() => {
    if ('scrollRestoration' in history) {
      history.scrollRestoration = 'manual';
    }
  }, []);

  return (
    <RecoilRoot>
      <QueryClientProvider client={queryClient}>
        <Hydrate state={pageProps.dehydratedState}>
          <SystemController />
          <SmoothScroll />
          <MetaHead meta={pageProps.meta} />
          <Suspense fallback={null}>
            <CookiesAgreement ref={cookieRef} />
          </Suspense>
          <Header
            phone={pageProps.phone}
            blogArticles={pageProps.blogArticles}
            blogNews={pageProps.blogNews}
            weather={pageProps.weather}
            weather_text={pageProps.weather_text}
            article={pageProps.article}
            serviceTypes={pageProps.serviceTypes}
            additionalServicesResponse={pageProps.additionalServicesResponse}
          />
          <div className="page-animate-bg js-page-animate-bg" />
          <Preloader />
          <main className="main">
            <PageTransitionWrapper pageProps={pageProps}>
              <Component {...pageProps} key={stripHash(stripQuery(router.asPath))} />
            </PageTransitionWrapper>
          </main>
          <Footer
            phone={pageProps.phone}
            email={pageProps.email}
            address={pageProps.address}
            mapLink={pageProps.mapLink}
            tgLink={pageProps.tgLink}
            instLink={pageProps.instLink}
            wpLink={pageProps.wpLink}
          />
          <Cursor />
          <FeedbackPopup allServices={pageProps.allServices} countries={pageProps.countries} />
          <OrderPopup />
          <BlogPopup />
          <AdditionalServicePopup />
        </Hydrate>
      </QueryClientProvider>
    </RecoilRoot>
  );
}
