'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useCart } from '@/components/client/Cart/CartProvider';
import {
  CheckoutForm,
  CheckoutFormData,
} from '@/components/client/Checkout/CheckoutForm';
import { OrderSummary } from '@/components/client/Checkout/OrderSummary';
import { Breadcrumbs } from '@/components/shared/Breadcrumbs/Breadcrumbs';
import styles from './page.module.scss';

interface Order extends CheckoutFormData {
  orderId: string;
  items: Array<{
    itemId: string;
    name: string;
    price: number;
    quantity: number;
    image: string;
  }>;
  totalPrice: number;
  createdAt: string;
}

export default function CheckoutPage() {
  const router = useRouter();
  const { items, totalPrice, clearCart, isHydrated } = useCart();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  // Redirect if cart is empty (only after hydration)
  useEffect(() => {
    if (isHydrated && items.length === 0) {
      router.push('/cart');
    }
  }, [items.length, router, isHydrated]);

  const handleSubmit = async (data: CheckoutFormData) => {
    setIsSubmitting(true);
    setSubmitError(null);

    // Simulate API call delay
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // Generate order ID
    const orderId = `ORD-${Date.now()}-${Math.random().toString(36).substring(2, 11)}`;

    // Create order object
    const order: Order = {
      ...data,
      orderId,
      items: items.map((item) => ({
        itemId: item.itemId,
        name: item.name,
        price: item.price,
        quantity: item.quantity,
        image: item.image,
      })),
      totalPrice,
      createdAt: new Date().toISOString(),
    };

    // Save order to localStorage
    try {
      const existingOrders = localStorage.getItem('orders');
      const orders = existingOrders ? JSON.parse(existingOrders) : [];
      orders.push(order);
      localStorage.setItem('orders', JSON.stringify(orders));

      // Clear cart
      clearCart();

      // Redirect to success page
      router.push(`/checkout/success?orderId=${orderId}`);
    } catch (error) {
      console.error('Failed to save order:', error);
      setIsSubmitting(false);
      setSubmitError('Failed to place order. Please try again.');
    }
  };

  // Show nothing while checking cart (prevent flash of content)
  if (!isHydrated) {
    return null;
  }

  // If cart is empty, return null (will redirect via useEffect)
  if (items.length === 0) {
    return null;
  }

  // Convert CartProduct[] to the format expected by OrderSummary
  const orderItems = items.map((item) => ({
    product: item,
    quantity: item.quantity,
  }));

  return (
    <div className={styles.checkout}>
      <Breadcrumbs />

      <h1 className={styles.checkout__title}>Checkout</h1>

      {submitError && (
        <p className={styles.checkout__error}>{submitError}</p>
      )}

      <div className={styles.checkout__content}>
        <div className={styles.checkout__form}>
          <CheckoutForm onSubmit={handleSubmit} isSubmitting={isSubmitting} />
        </div>

          <div className={styles.checkout__summary}>
            <OrderSummary items={orderItems} totalPrice={totalPrice} />
          </div>
        </div>

        <div className={styles.checkout__back}>
          <Link href="/cart" className={styles.checkout__link}>
            ← Back to Cart
          </Link>
        </div>
    </div>
  );
}
