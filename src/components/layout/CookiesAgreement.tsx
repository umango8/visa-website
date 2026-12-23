import React, { forwardRef } from 'react';
import classNames from 'classnames';
import { AnimatePresence, motion } from 'framer-motion';
import Button from '@/components/ui/Button';
import AppLink from '@/components/ui/AppLink';
import PreloaderGate from '@/components/common/PreloaderGate';
import { useCookies } from '@/hooks/useCookies';
import { tp } from '@/lib/typograf';

const CookiesAgreement = forwardRef<HTMLDivElement, { className?: string }>((props, ref) => {
  const [cookies, setCookie] = useCookies(['COOKIES_USAGE_ACCEPTED']);

  return (
    <AnimatePresence>
      {!cookies.COOKIES_USAGE_ACCEPTED && (
        <PreloaderGate>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{
              opacity: 1,
              y: 0,
              transition: { duration: 0.6, ease: 'easeOut', delay: 1.7 },
            }}
            exit={{
              opacity: 0,
              y: -10,
              transition: { duration: 0.6, ease: 'easeOut' },
            }}
            ref={ref}
            className={classNames('cookies-agreement', props.className)}
          >
            <div className="cookies-agreement__subtitle text-s">Cookies</div>
            <div className="cookies-agreement__bottom">
              <div className="text-caption cookies-agreement__text">
                We use{' '}
                <AppLink href="/cookie-policy" target="_blank">
                  cookies
                </AppLink>
                {tp(', to improve the user experience')}
              </div>
              <Button
                variant="gray"
                className="cookies-agreement__btn text-m"
                onClick={() => setCookie('COOKIES_USAGE_ACCEPTED', 'true')}
                aria-label="close cookies window"
              >
                OK
              </Button>
            </div>
          </motion.div>
        </PreloaderGate>
      )}
    </AnimatePresence>
  );
});

CookiesAgreement.displayName = 'CookiesAgreement';
export default CookiesAgreement;
