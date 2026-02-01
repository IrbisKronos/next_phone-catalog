'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import styles from './CheckoutForm.module.scss';

const checkoutSchema = z.object({
  firstName: z
    .string()
    .min(2, 'First name must be at least 2 characters')
    .regex(/^[a-zA-Z\s]+$/, 'First name can only contain letters'),
  lastName: z
    .string()
    .min(2, 'Last name must be at least 2 characters')
    .regex(/^[a-zA-Z\s]+$/, 'Last name can only contain letters'),
  email: z.string().email('Please enter a valid email address'),
  phone: z
    .string()
    .regex(
      /^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/,
      'Please enter a valid phone number',
    ),
  address: z.string().min(5, 'Address must be at least 5 characters'),
  city: z.string().min(2, 'City must be at least 2 characters'),
  zipCode: z.string().regex(/^\d{5}$/, 'Zip code must be 5 digits'),
});

export type CheckoutFormData = z.infer<typeof checkoutSchema>;

interface CheckoutFormProps {
  onSubmit: (data: CheckoutFormData) => void;
  isSubmitting: boolean;
}

export const CheckoutForm: React.FC<CheckoutFormProps> = ({
  onSubmit,
  isSubmitting,
}) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CheckoutFormData>({
    resolver: zodResolver(checkoutSchema),
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
      <h2 className={styles.form__title}>Shipping Information</h2>

      <div className={styles.form__row}>
        <div className={styles.form__field}>
          <label htmlFor="firstName" className={styles.form__label}>
            First Name *
          </label>
          <input
            id="firstName"
            type="text"
            className={`${styles.form__input} ${errors.firstName ? styles['form__input--error'] : ''}`}
            {...register('firstName')}
            disabled={isSubmitting}
          />
          {errors.firstName && (
            <span className={styles.form__error}>
              {errors.firstName.message}
            </span>
          )}
        </div>

        <div className={styles.form__field}>
          <label htmlFor="lastName" className={styles.form__label}>
            Last Name *
          </label>
          <input
            id="lastName"
            type="text"
            className={`${styles.form__input} ${errors.lastName ? styles['form__input--error'] : ''}`}
            {...register('lastName')}
            disabled={isSubmitting}
          />
          {errors.lastName && (
            <span className={styles.form__error}>
              {errors.lastName.message}
            </span>
          )}
        </div>
      </div>

      <div className={styles.form__field}>
        <label htmlFor="email" className={styles.form__label}>
          Email *
        </label>
        <input
          id="email"
          type="email"
          className={`${styles.form__input} ${errors.email ? styles['form__input--error'] : ''}`}
          {...register('email')}
          disabled={isSubmitting}
        />
        {errors.email && (
          <span className={styles.form__error}>{errors.email.message}</span>
        )}
      </div>

      <div className={styles.form__field}>
        <label htmlFor="phone" className={styles.form__label}>
          Phone *
        </label>
        <input
          id="phone"
          type="tel"
          className={`${styles.form__input} ${errors.phone ? styles['form__input--error'] : ''}`}
          {...register('phone')}
          disabled={isSubmitting}
          placeholder="+1234567890"
        />
        {errors.phone && (
          <span className={styles.form__error}>{errors.phone.message}</span>
        )}
      </div>

      <div className={styles.form__field}>
        <label htmlFor="address" className={styles.form__label}>
          Address *
        </label>
        <input
          id="address"
          type="text"
          className={`${styles.form__input} ${errors.address ? styles['form__input--error'] : ''}`}
          {...register('address')}
          disabled={isSubmitting}
        />
        {errors.address && (
          <span className={styles.form__error}>{errors.address.message}</span>
        )}
      </div>

      <div className={styles.form__row}>
        <div className={styles.form__field}>
          <label htmlFor="city" className={styles.form__label}>
            City *
          </label>
          <input
            id="city"
            type="text"
            className={`${styles.form__input} ${errors.city ? styles['form__input--error'] : ''}`}
            {...register('city')}
            disabled={isSubmitting}
          />
          {errors.city && (
            <span className={styles.form__error}>{errors.city.message}</span>
          )}
        </div>

        <div className={styles.form__field}>
          <label htmlFor="zipCode" className={styles.form__label}>
            Zip Code *
          </label>
          <input
            id="zipCode"
            type="text"
            className={`${styles.form__input} ${errors.zipCode ? styles['form__input--error'] : ''}`}
            {...register('zipCode')}
            disabled={isSubmitting}
            placeholder="12345"
          />
          {errors.zipCode && (
            <span className={styles.form__error}>{errors.zipCode.message}</span>
          )}
        </div>
      </div>

      <button
        type="submit"
        className={styles.form__submit}
        disabled={isSubmitting}
      >
        {isSubmitting ? 'Processing...' : 'Place Order'}
      </button>
    </form>
  );
};
