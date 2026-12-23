import React, { useRef, useState } from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { AnimatePresence, motion } from 'framer-motion';
import classNames from 'classnames';
import Popup from './Popup';
import Input from '@/components/ui/Input';
import PhoneInput from '@/components/ui/PhoneInput';
import Button from '@/components/ui/Button';
import AppLink from '@/components/ui/AppLink';
import Select from '@/components/ui/Select';
import { CheckIcon } from '@/components/icons';
import { isValidPhone } from '@/lib/format';
import { tp } from '@/lib/typograf';
import { POPUP_FEEDBACK, useFormServiceAndCountry } from '@/state/atoms';
import type { NamedItem } from '@/types';

const feedbackSchema = Yup.object({
  name: Yup.string().required('Name is required'),
  phone: Yup.string()
    .required('Phone is required')
    .test('test-custom-phone', 'Invalid phone number', (val) => typeof val === 'string' && isValidPhone(val)),
  email: Yup.string()
    .required('Email is required')
    .matches(
      /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/,
      'Invalid email address'
    ),
  policy_agreement: Yup.boolean().oneOf([true], 'You must agree with the privacy policy'),
});

interface FeedbackFormValues {
  check_val: string;
  name: string;
  phone: string;
  email: string;
  policy_agreement: boolean;
}

interface FeedbackPopupProps {
  allServices?: NamedItem[];
  countries?: NamedItem[];
}

export default function FeedbackPopup({ allServices = [], countries = [] }: FeedbackPopupProps) {
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const [status, setStatus] = useState<{ status: string; message: string } | null>(null);
  const [, setSelectedService] = useState<number | null>(null);
  const [, setSelectedCountry] = useState<number | null>(null);
  const [formState] = useFormServiceAndCountry();

  const installedServiceIdx = allServices.findIndex((s) => s.id === formState.serviceId);
  const installedCountryIdx = countries.findIndex((c) => c.id === formState.countryId);

  const {
    handleSubmit,
    handleChange,
    handleBlur,
    values,
    errors,
    touched,
    isSubmitting,
    setFieldTouched,
    setValues,
    setTouched,
    initialTouched,
    initialValues,
  } = useFormik<FeedbackFormValues>({
    initialValues: {
      check_val: '1',
      name: '',
      phone: '',
      email: '',
      policy_agreement: false,
    },
    validationSchema: feedbackSchema,
    onSubmit: () => {
      if (timerRef.current) clearTimeout(timerRef.current);
      setStatus(null);
      return new Promise<void>((resolve) => {
        setTimeout(() => {
          setStatus({
            status: 'success',
            message: 'Thank you. Your message has been sent.',
          });
          setValues(initialValues);
          setTouched(initialTouched);
          timerRef.current = setTimeout(() => {
            setStatus(null);
          }, 5000);
          resolve();
        }, 1500);
      });
    },
  });

  const handleFocus = (e: React.FocusEvent<HTMLInputElement>) => {
    setFieldTouched(e.target.name, false);
  };

  return (
    <Popup name={POPUP_FEEDBACK} className="feedback-popup" contentRef={contentRef}>
      <form
        className="feedback-form"
        noValidate
        onSubmit={(e) => {
          e.preventDefault();
          handleSubmit();
        }}
      >
        <h2 className="feedback-form__top text-xxl">
          Get
          <br />
          in touch
        </h2>
        <div className="feedback-form__center">
          <input type="hidden" name="check_val" value="1" />
          <div className="feedback-form__item">
            <Input
              label="Name"
              name="name"
              value={values.name}
              onInput={handleChange}
              onChange={handleChange}
              onFocus={handleFocus}
              onBlur={handleBlur}
              valid={!(touched.name && errors.name)}
              isFilled={values.name.length > 0}
              required
            />
          </div>
          <div className="feedback-form__item">
            <PhoneInput
              type="tel"
              name="phone"
              label="Phone"
              value={values.phone}
              onInput={handleChange}
              onChange={handleChange}
              onFocus={handleFocus}
              onBlur={handleBlur}
              valid={!(touched.phone && errors.phone)}
              isFilled={values.phone.length > 0}
              required
            />
          </div>
          <div className="feedback-form__item">
            <Input
              type="email"
              name="email"
              label="Email"
              value={values.email}
              onInput={handleChange}
              onChange={handleChange}
              onFocus={handleFocus}
              onBlur={handleBlur}
              valid={!(touched.email && errors.email)}
              isFilled={values.email.length > 0}
              required
            />
          </div>
          {allServices.length > 0 && (
            <div className="feedback-form__item">
              <Select
                name="project_type"
                label="Select a service"
                className="feedback-form__item-select"
                items={allServices}
                installedIndex={installedServiceIdx}
                onChangeHandler={(_e, item) => {
                  if (item?.id) setSelectedService(item.id);
                }}
                portalNode={contentRef.current ?? undefined}
              />
            </div>
          )}
          {countries.length > 0 && (
            <div className="feedback-form__item">
              <Select
                name="country"
                label="Country of interest"
                className="feedback-form__item-select"
                items={countries}
                installedIndex={installedCountryIdx}
                onChangeHandler={(_e, item) => {
                  if (item?.id) setSelectedCountry(item.id);
                }}
                portalNode={contentRef.current ?? undefined}
              />
            </div>
          )}
        </div>
        <p className="feedback-form__agree text-s">
          <label htmlFor="policy_agreement" className="checkbox">
            <input
              id="policy_agreement"
              type="checkbox"
              name="policy_agreement"
              value="Y"
              onChange={handleChange}
              className={classNames('checkbox__input', {
                'is-error': !!touched.policy_agreement && !!errors.policy_agreement,
              })}
              checked={values.policy_agreement}
            />
            <span className="checkbox__icon">
              <CheckIcon />
            </span>
            <span className="checkbox__label text-s">
              I&nbsp;agree&nbsp;with&nbsp;the{' '}
              <AppLink target="_blank" href="/privacy-policy/" className="link">
                privacy policy
              </AppLink>
            </span>
          </label>
        </p>
        <div className="feedback-form__submit">
          {isSubmitting && <div className="loader" />}
          <Button type="submit" variant="dark" className="text-m" disabled={isSubmitting}>
            Apply Now
          </Button>
        </div>
        <AnimatePresence>
          {status && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, transition: { duration: 0.3, ease: 'easeIn' } }}
              exit={{ opacity: 0 }}
              className="feedback-form__status"
            >
              <div className="feedback-form__status-inner">
                <div className="feedback-form__status-text text-s">Success</div>
                <div className="feedback-form__status-message text-xxxl">
                  {status.message ? tp(status.message) : 'Thank you. Your message has been sent.'}
                </div>
                <button
                  type="button"
                  className="link feedback-form__status-link text-m"
                  onClick={() => {
                    setStatus(null);
                    if (timerRef.current) clearTimeout(timerRef.current);
                  }}
                >
                  Submit another response
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </form>
    </Popup>
  );
}
