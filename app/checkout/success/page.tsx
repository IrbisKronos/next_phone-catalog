'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import styles from './page.module.scss';

interface OrderItem {
  itemId: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
}

interface Order {
  orderId: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  zipCode: string;
  items: OrderItem[];
  totalPrice: number;
  createdAt: string;
}

function SuccessContent() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get('orderId');
  const [order, setOrder] = useState<Order | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!orderId) {
      setIsLoading(false);
      return;
    }

    // Retrieve order from localStorage
    try {
      const ordersData = localStorage.getItem('orders');
      if (ordersData) {
        const orders: Order[] = JSON.parse(ordersData);
        const foundOrder = orders.find((o) => o.orderId === orderId);
        setOrder(foundOrder || null);
      }
    } catch (error) {
      console.error('Failed to load order:', error);
    } finally {
      setIsLoading(false);
    }
  }, [orderId]);

  if (isLoading) {
    return (
      <div className="container">
        <div className={styles.success}>
          <div className={styles.success__loading}>Loading...</div>
        </div>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="container">
        <div className={styles.success}>
          <div className={styles.success__error}>
            <h1 className={styles.success__title}>Order Not Found</h1>
            <p className={styles.success__message}>
              We couldn&apos;t find your order. Please check your order ID or
              contact support.
            </p>
            <Link href="/" className={styles.success__button}>
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const totalItems = order.items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="container">
      <div className={styles.success}>
        <div className={styles.success__icon}>
          <svg
            width="80"
            height="80"
            viewBox="0 0 80 80"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle cx="40" cy="40" r="40" fill="#4CAF50" fillOpacity="0.1" />
            <circle cx="40" cy="40" r="30" fill="#4CAF50" />
            <path
              d="M28 40L36 48L52 32"
              stroke="white"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        <h1 className={styles.success__title}>Order Placed Successfully!</h1>

        <p className={styles.success__message}>
          Thank you for your order. We&apos;ve sent a confirmation email to{' '}
          <strong>{order.email}</strong>.
        </p>

        <div className={styles.success__details}>
          <div className={styles.detail}>
            <span className={styles.detail__label}>Order ID:</span>
            <span className={styles.detail__value}>{order.orderId}</span>
          </div>

          <div className={styles.detail}>
            <span className={styles.detail__label}>Order Date:</span>
            <span className={styles.detail__value}>
              {new Date(order.createdAt).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
              })}
            </span>
          </div>

          <div className={styles.detail}>
            <span className={styles.detail__label}>Total Items:</span>
            <span className={styles.detail__value}>{totalItems}</span>
          </div>

          <div className={styles.detail}>
            <span className={styles.detail__label}>Total Amount:</span>
            <span className={styles.detail__price}>${order.totalPrice}</span>
          </div>
        </div>

        <div className={styles.success__shipping}>
          <h2 className={styles.success__subtitle}>Shipping Address</h2>
          <p className={styles.success__address}>
            {order.firstName} {order.lastName}
            <br />
            {order.address}
            <br />
            {order.city}, {order.zipCode}
            <br />
            {order.phone}
          </p>
        </div>

        <div className={styles.success__items}>
          <h2 className={styles.success__subtitle}>Order Items</h2>
          <div className={styles.items}>
            {order.items.map((item) => (
              <div key={item.itemId} className={styles.item}>
                <div className={styles.item__image}>
                  <Image
                    src={`/${item.image}`}
                    alt={item.name}
                    width={80}
                    height={80}
                    style={{ objectFit: 'contain' }}
                  />
                </div>
                <div className={styles.item__details}>
                  <h3 className={styles.item__name}>{item.name}</h3>
                  <p className={styles.item__quantity}>Qty: {item.quantity}</p>
                </div>
                <div className={styles.item__price}>${item.price}</div>
              </div>
            ))}
          </div>
        </div>

        <Link href="/" className={styles.success__button}>
          Continue Shopping
        </Link>
      </div>
    </div>
  );
}

export default function SuccessPage() {
  return (
    <Suspense
      fallback={
        <div className="container">
          <div className={styles.success}>
            <div className={styles.success__loading}>Loading...</div>
          </div>
        </div>
      }
    >
      <SuccessContent />
    </Suspense>
  );
}
