'use client';

import React from 'react';
import Link from 'next/link';
import { Lock } from 'lucide-react';

interface OrderSummaryCardProps {
  subtotal: number;
  /** If true, hides the "Proceed to Checkout" button (used on Checkout page) */
  hideCheckoutButton?: boolean;
}

const DELIVERY_FEE = 350;
const FREE_DELIVERY_THRESHOLD = 3500;

export default function OrderSummaryCard({
  subtotal,
  hideCheckoutButton = false,
}: OrderSummaryCardProps) {
  const isFreeDelivery = subtotal >= FREE_DELIVERY_THRESHOLD;
  const deliveryFee = isFreeDelivery ? 0 : DELIVERY_FEE;
  const total = subtotal + deliveryFee;

  return (
    <div className="rounded-2xl bg-white border border-gray-100 shadow-sm p-6">
      <h3 className="font-playfair text-lg font-bold text-brand-900 mb-5">
        Order Summary
      </h3>

      <div className="space-y-3 mb-5">
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-600">Subtotal</span>
          <span className="font-semibold text-brand-900">
            LKR {subtotal.toLocaleString()}
          </span>
        </div>

        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-600">Delivery</span>
          {isFreeDelivery ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-green-50 text-green-700 text-xs font-semibold px-2.5 py-1 border border-green-200">
              Free Delivery ✓
            </span>
          ) : (
            <span className="font-semibold text-brand-900">
              LKR {DELIVERY_FEE.toLocaleString()}
            </span>
          )}
        </div>

        <div className="border-t border-gray-100 pt-3 flex items-center justify-between">
          <span className="font-playfair text-lg font-bold text-brand-900">Total</span>
          <span className="font-playfair text-2xl font-bold text-brand-900">
            LKR {total.toLocaleString()}
          </span>
        </div>
      </div>

      {!hideCheckoutButton && (
        <>
          <Link
            href="/checkout"
            className="flex w-full items-center justify-center gap-2 bg-gold-400 hover:bg-gold-300 text-brand-900 font-semibold rounded-full px-6 py-3 transition-all duration-200 hover:scale-105 active:scale-95 text-sm"
          >
            Proceed to Checkout →
          </Link>
          <div className="flex items-center justify-center gap-1.5 mt-3">
            <Lock className="h-3 w-3 text-gray-400" />
            <span className="text-xs text-gray-400">
              Secure checkout — PayHere & COD available
            </span>
          </div>
        </>
      )}
    </div>
  );
}

export { DELIVERY_FEE, FREE_DELIVERY_THRESHOLD };
