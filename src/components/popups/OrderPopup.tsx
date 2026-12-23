import React, { useCallback, useState } from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { AnimatePresence, motion } from 'framer-motion';
import Popup from './Popup';
import Input from '@/components/ui/Input';
import PhoneInput from '@/components/ui/PhoneInput';
import Button from '@/components/ui/Button';
import { ClockLargeIcon } from '@/components/icons';
import { isValidPhone } from '@/lib/format';
import { POPUP_ORDER } from '@/state/atoms';
import type { OrderInfo } from '@/types';

const orderSchema = Yup.object({
  phone: Yup.string()
    .required()
    .test('test-custom-phone', 'Invalid phone', (val) => typeof val === 'string' && isValidPhone(val)),
  id: Yup.string().required(),
});

interface OrderCheckResponse {
  status: 'success' | 'error';
  data?: OrderInfo;
}

const checkOrderMock = (): Promise<OrderCheckResponse> =>
  new Promise((resolve) => {
    setTimeout(() => {
      const now = new Date();
      const fmt = (d: Date) => d.toISOString().split('T')[0];
      const expected = new Date(now);
      expected.setDate(expected.getDate() + 20);
      resolve({
        status: 'success',
        data: {
          status: 'In progress',
          date_receiving_text: 'Expected delivery date',
          date_receiving: fmt(expected),
          message: 'Your order is being processed.',
          service_name: 'Visa Application',
          country_name: 'Canada',
          date: fmt(now),
        },
      });
    }, 1000);
  });

export default function OrderPopup() {
  const [result, setResult] = useState<OrderCheckResponse | null>(null);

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
  } = useFormik({
    initialValues: {
      check_val: '1',
      id: '',
      phone: '',
    },
    validationSchema: orderSchema,
    onSubmit: async () => {
      setResult(null);
      try {
        const res = await checkOrderMock();
        setResult(res);
      } catch {
        setResult(null);
      }
    },
  });

  const handleClose = useCallback(() => {
    setTimeout(() => {
      setResult(null);
      setValues(initialValues);
      setTouched(initialTouched);
    }, 500);
  }, [initialTouched, initialValues, setTouched, setValues]);

  const handleFocus = (e: React.FocusEvent<HTMLInputElement>) => {
    setFieldTouched(e.target.name, false);
  };

  return (
    <Popup name={POPUP_ORDER} className="order-popup" onClose={handleClose}>
      <form
        action="#"
        className="feedback-form order-form"
        noValidate
        onSubmit={(e) => {
          e.preventDefault();
          handleSubmit();
        }}
      >
        <h2 className="feedback-form__top text-xxl">Check Order Status</h2>
        <div className="feedback-form__center">
          <input type="hidden" name="check_val" value="1" />
          <div className="feedback-form__row">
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
                type="number"
                name="id"
                label="Order Number"
                value={values.id}
                onInput={handleChange}
                onChange={handleChange}
                onFocus={handleFocus}
                onBlur={handleBlur}
                valid={!(touched.id && errors.id)}
                isFilled={String(values.id).length > 0}
                required
              />
            </div>
          </div>
        </div>
        <div className="feedback-form__submit">
          {isSubmitting && <div className="loader" />}
          <Button
            type="submit"
            variant="dark"
            className="text-m"
            disabled={String(values.id).length === 0 || values.phone.length === 0 || isSubmitting}
          >
            Check
          </Button>
        </div>
        <AnimatePresence>
          {result && result.status === 'success' && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, transition: { duration: 0.3, ease: 'easeIn' } }}
              exit={{ opacity: 0 }}
              className="feedback-form__status"
            >
              <div className="order-form__status">
                <div className="order-form__status-head text-xxl">
                  <p>Your Order</p>
                  <p>#{values.id}</p>
                </div>
                <div className="order-form__status-content">
                  <div className="order-form__status-content-row">
                    <div className="order-form__status-content-left">
                      <div className="order-form__status-icon">
                        <ClockLargeIcon />
                      </div>
                      {result.data?.status && (
                        <div className="order-form__status-inner">
                          <div className="order-form__status-label text-s">Status</div>
                          <div className="order-form__status-value text-m">{result.data.status}</div>
                        </div>
                      )}
                    </div>
                    {result.data?.date_receiving && (
                      <div className="order-form__status-content-right">
                        {result.data.date_receiving_text && (
                          <div className="order-form__status-label text-s">
                            {result.data.date_receiving_text}
                          </div>
                        )}
                        <div className="order-form__status-value text-m">
                          {result.data.date_receiving}
                        </div>
                      </div>
                    )}
                  </div>
                  {result.data?.message && (
                    <div className="order-form__status-message text-m">{result.data.message}</div>
                  )}
                </div>
                <div className="order-form__status-bottom">
                  {result.data?.service_name && (
                    <div className="order-form__status-bottom-item">
                      <div className="order-form__status-label text-s">Service:</div>
                      <div className="order-form__status-value text-m">
                        {result.data.service_name}
                      </div>
                    </div>
                  )}
                  {result.data?.country_name && (
                    <div className="order-form__status-bottom-item">
                      <div className="order-form__status-label text-s">Country:</div>
                      <div className="order-form__status-value text-m">
                        {result.data.country_name}
                      </div>
                    </div>
                  )}
                  {result.data?.date && (
                    <div className="order-form__status-bottom-item">
                      <div className="order-form__status-label text-s">Order Date:</div>
                      <div className="order-form__status-value text-m">{result.data.date}</div>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </form>
    </Popup>
  );
}
