import { useCallback } from 'react';
import { atom, selector, useRecoilState, useRecoilValue, useSetRecoilState } from 'recoil';

export const POPUP_MENU = 'menu';
export const POPUP_FEEDBACK = 'feedback-popup';
export const POPUP_SERVICES = 'services-popup';
export const POPUP_REVIEWS = 'reviews-popup';
export const POPUP_BLOG = 'blog';
export const POPUP_ORDER = 'order-popup';
export const POPUP_ADDITIONAL_SERVICE = 'additional-service';
export const POPUP_TEST = 'test-popup';

export type HeaderTheme = 'light' | 'dark';
export type DeviceType =
  | 'desktop'
  | 'horizontal-tablet'
  | 'vertical-tablet'
  | 'horizontal-mobile'
  | 'vertical-mobile';

export interface FormServiceAndCountry {
  serviceId: number;
  countryId: number;
}

export interface PageTransitionConfig {
  mode: 'wait' | 'sync' | 'popLayout';
  name: 'default' | 'instant';
}

export const openedPopupsState = atom<string[]>({
  key: 'openedPopupsState',
  default: [],
});

export const useOpenedPopups = () => useRecoilValue(openedPopupsState);

export const usePopups = () => {
  const setOpenedPopups = useSetRecoilState(openedPopupsState);
  const openPopup = useCallback(
    (name: string) => setOpenedPopups((prev) => [...new Set([...prev, name])]),
    [setOpenedPopups]
  );
  const closePopup = useCallback(
    (name: string) => setOpenedPopups((prev) => prev.filter((item) => item !== name)),
    [setOpenedPopups]
  );
  return { setOpenedPopups, openPopup, closePopup };
};

const isMenuOpenedState = selector<boolean>({
  key: 'isMenuOpenedState',
  get: ({ get }) => get(openedPopupsState).includes(POPUP_MENU),
});
export const useIsMenuOpened = () => useRecoilValue(isMenuOpenedState);

const isFeedbackPopupOpenedState = selector<boolean>({
  key: 'isFeedbackPopupOpenedState',
  get: ({ get }) => get(openedPopupsState).includes(POPUP_FEEDBACK),
});
export const useIsFeedbackPopupOpened = () => useRecoilValue(isFeedbackPopupOpenedState);

const isServicesPopupOpenedState = selector<boolean>({
  key: 'isServicesPopupOpenedState',
  get: ({ get }) => get(openedPopupsState).includes(POPUP_SERVICES),
});
export const useIsServicesPopupOpened = () => useRecoilValue(isServicesPopupOpenedState);

const isReviewsPopupOpenedState = selector<boolean>({
  key: 'isReviewsPopupOpenedState',
  get: ({ get }) => get(openedPopupsState).includes(POPUP_REVIEWS),
});
export const useIsReviewsPopupOpened = () => useRecoilValue(isReviewsPopupOpenedState);

const isBlogPopupOpenedState = selector<boolean>({
  key: 'isBlogPopupOpenedState',
  get: ({ get }) => get(openedPopupsState).includes(POPUP_BLOG),
});
export const useIsBlogPopupOpened = () => useRecoilValue(isBlogPopupOpenedState);

export const headerThemeState = atom<HeaderTheme>({
  key: 'headerThemeState',
  default: 'dark',
});
export const useHeaderTheme = () => useRecoilState(headerThemeState);

export const preloaderReadyState = atom<boolean>({
  key: 'preloaderReadyState',
  default: false,
});

export const introImageIndexState = atom<number>({
  key: 'introImageIndexState',
  default: 0,
});
export const useIntroImageIndex = () => useRecoilState(introImageIndexState);

export const scrollLockState = atom<boolean>({
  key: 'scrollLockState',
  default: false,
});
export const useScrollLock = () => useRecoilState(scrollLockState);

export const mediaQueryDeviceState = atom<DeviceType>({
  key: 'mediaQueryDeviceState',
  default: 'desktop',
});
export const useDevice = () => useRecoilState(mediaQueryDeviceState);

export const formServiceAndCountryState = atom<FormServiceAndCountry>({
  key: 'formServiceAndCountryState',
  default: { serviceId: -1, countryId: -1 },
});
export const useFormServiceAndCountry = () => useRecoilState(formServiceAndCountryState);

export const blogSlugState = atom<string>({
  key: 'blogSlugState',
  default: '',
});
export const useBlogSlug = () => useRecoilState(blogSlugState);

export const additionalServiceSlugState = atom<string>({
  key: 'additionalServiceSlugState',
  default: '',
});
export const useAdditionalServiceSlug = () => useRecoilState(additionalServiceSlugState);

export const pageTransitionState = atom<PageTransitionConfig>({
  key: 'pageTransitionState',
  default: { mode: 'wait', name: 'default' },
});
export const usePageTransition = () => useRecoilState(pageTransitionState);

export const popupCursorOpenedState = atom<boolean>({
  key: 'popupCursorOpenedState',
  default: false,
});
export const usePopupCursorOpened = () => useRecoilState(popupCursorOpenedState);

export const cursorTypeState = atom<'default' | string>({
  key: 'cursorTypeState',
  default: 'default',
});
export const useCursorType = () => useRecoilState(cursorTypeState);
