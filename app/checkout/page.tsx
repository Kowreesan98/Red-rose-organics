'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { ShieldCheck, Banknote, Loader2 } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import OrderSummaryCard from '@/components/OrderSummaryCard';
import { useCart } from '@/components/providers/CartProvider';
import { initiatePayHerePayment } from '@/lib/payhere';
import { fadeInUp } from '@/lib/animations';

const SRI_LANKA_DISTRICTS = [
  'Ampara', 'Anuradhapura', 'Badulla', 'Batticaloa', 'Colombo',
  'Galle', 'Gampaha', 'Hambantota', 'Jaffna', 'Kalutara',
  'Kandy', 'Kegalle', 'Kilinochchi', 'Kurunegala', 'Mannar',
  'Matale', 'Matara', 'Monaragala', 'Mullaitivu', 'Nuwara Eliya',
  'Polonnaruwa', 'Puttalam', 'Ratnapura', 'Trincomalee', 'Vavuniya',
];

const checkoutSchema = z.object({
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  email: z.string().email('Enter a valid email address'),
  phone: z.string().min(9, 'Enter a valid phone number').regex(/^\d+$/, 'Phone must be numeric only'),
  address: z.string().min(5, 'Enter your full delivery address'),
  city: z.string().min(2, 'City is required'),
  district: z.string().min(1, 'Select your district'),
  postalCode: z.string().optional(),
});

type CheckoutFormData = z.infer<typeof checkoutSchema>;

const DELIVERY_FEE = 350;
const FREE_DELIVERY_THRESHOLD = 3500;

export default function CheckoutPage() {
  const router = useRouter();
  const { items, totalPrice, clearCart } = useCart();
  const [paymentMethod, setPaymentMethod] = useState<'payhere' | 'cod'>('payhere');
  const [isProcessing, setIsProcessing] = useState(false);
  const [showCodModal, setShowCodModal] = useState(false);

  const isFreeDelivery = totalPrice >= FREE_DELIVERY_THRESHOLD;
  const deliveryFee = isFreeDelivery ? 0 : DELIVERY_FEE;
  const orderTotal = totalPrice + deliveryFee;

  const {
    register,
    handleSubmit,
    formState: { errors },
    getValues,
  } = useForm<CheckoutFormData>({
    resolver: zodResolver(checkoutSchema),
    mode: 'onBlur',
  });

  const generateOrderId = () =>
    'RRO-' + Date.now().toString(36).toUpperCase();

  const onSubmit = (data: CheckoutFormData) => {
    if (items.length === 0) return;
    setIsProcessing(true);
    const orderId = generateOrderId();

    if (paymentMethod === 'cod') {
      setIsProcessing(false);
      setShowCodModal(true);
    } else {
      initiatePayHerePayment({
        orderId,
        amount: orderTotal,
        firstName: data.firstName,
        lastName: data.lastName,
        email: data.email,
        phone: '0' + data.phone,
        address: data.address,
        city: data.city,
        items: items.map((i) => ({
          name: i.product.name,
          qty: i.quantity,
          price: i.product.price,
        })),
      });
      setIsProcessing(false);
    }
  };

  const handleCodConfirm = () => {
    clearCart();
    router.push('/order-success?method=cod');
  };

  // Redirect if cart is empty
  if (items.length === 0) {
    return (
      <main className="min-h-screen bg-gray-50/50">
        <Navbar />
        <section className="bg-brand-800 dot-grid-overlay pt-28 pb-12">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <h1 className="text-3xl sm:text-4xl font-playfair font-bold text-white">
              Checkout
            </h1>
          </div>
        </section>
        <div className="flex flex-col items-center justify-center py-24 text-center px-4">
          <h2 className="font-playfair text-2xl font-bold text-brand-900 mb-3">
            Your cart is empty
          </h2>
          <p className="text-gray-500 mb-6">Add some products before checking out.</p>
          <Link
            href="/#products"
            className="inline-flex items-center gap-2 bg-gold-400 hover:bg-gold-300 text-brand-900 font-semibold rounded-full px-6 py-3 transition-all duration-200 hover:scale-105 active:scale-95"
          >
            Shop Products
          </Link>
        </div>
        <Footer />
      </main>
    );
  }

  const inputClass = (hasError: boolean) =>
    `w-full rounded-xl border ${
      hasError ? 'border-red-400 focus:ring-red-400' : 'border-gray-200 focus:ring-brand-500'
    } px-4 py-3 text-sm focus:ring-2 outline-none transition-colors`;

  return (
    <main className="min-h-screen bg-gray-50/50">
      <Navbar />

      {/* Hero Band */}
      <section className="bg-brand-800 dot-grid-overlay pt-28 pb-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <nav className="mb-4 text-sm">
            <Link href="/" className="text-white/60 hover:text-white transition-colors">
              Home
            </Link>
            <span className="text-white/40 mx-2">→</span>
            <Link href="/cart" className="text-white/60 hover:text-white transition-colors">
              Cart
            </Link>
            <span className="text-white/40 mx-2">→</span>
            <span className="text-white">Checkout</span>
          </nav>
          <h1 className="text-3xl sm:text-4xl font-playfair font-bold text-white">
            Checkout
          </h1>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          {/* Mobile: Summary on top */}
          <div className="lg:hidden mb-8">
            <OrderSummaryCard subtotal={totalPrice} hideCheckoutButton />
          </div>

          <div className="lg:grid lg:grid-cols-5 gap-10">
            {/* Left Column — Form + Payment */}
            <motion.div
              variants={fadeInUp}
              initial="hidden"
              animate="visible"
              className="lg:col-span-3"
            >
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
                {/* SECTION A — Delivery Details */}
                <div className="rounded-2xl bg-white border border-gray-100 shadow-sm p-6 sm:p-8">
                  <h2 className="font-playfair text-xl font-bold text-brand-900 mb-6">
                    Delivery Details
                  </h2>

                  <div className="space-y-4">
                    {/* Row 1: First + Last Name */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">
                          First Name
                        </label>
                        <input
                          {...register('firstName')}
                          className={inputClass(!!errors.firstName)}
                          placeholder="John"
                        />
                        {errors.firstName && (
                          <p className="text-red-500 text-xs mt-1">{errors.firstName.message}</p>
                        )}
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">
                          Last Name
                        </label>
                        <input
                          {...register('lastName')}
                          className={inputClass(!!errors.lastName)}
                          placeholder="Doe"
                        />
                        {errors.lastName && (
                          <p className="text-red-500 text-xs mt-1">{errors.lastName.message}</p>
                        )}
                      </div>
                    </div>

                    {/* Row 2: Email */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">
                        Email Address
                      </label>
                      <input
                        {...register('email')}
                        type="email"
                        className={inputClass(!!errors.email)}
                        placeholder="john@example.com"
                      />
                      {errors.email && (
                        <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>
                      )}
                    </div>

                    {/* Row 3: Phone */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">
                        Phone Number
                      </label>
                      <div className="flex">
                        <span className="inline-flex items-center rounded-l-xl border border-r-0 border-gray-200 bg-gray-50 px-3 text-sm text-gray-500">
                          +94
                        </span>
                        <input
                          {...register('phone')}
                          className={`flex-1 rounded-r-xl border ${
                            errors.phone
                              ? 'border-red-400 focus:ring-red-400'
                              : 'border-gray-200 focus:ring-brand-500'
                          } px-4 py-3 text-sm focus:ring-2 outline-none transition-colors`}
                          placeholder="712345678"
                        />
                      </div>
                      {errors.phone && (
                        <p className="text-red-500 text-xs mt-1">{errors.phone.message}</p>
                      )}
                    </div>

                    {/* Row 4: Address */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">
                        Delivery Address
                      </label>
                      <textarea
                        {...register('address')}
                        rows={3}
                        className={inputClass(!!errors.address)}
                        placeholder="123 Main Street, Apartment 4B"
                      />
                      {errors.address && (
                        <p className="text-red-500 text-xs mt-1">{errors.address.message}</p>
                      )}
                    </div>

                    {/* Row 5: City */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">
                        City
                      </label>
                      <input
                        {...register('city')}
                        className={inputClass(!!errors.city)}
                        placeholder="Colombo"
                      />
                      {errors.city && (
                        <p className="text-red-500 text-xs mt-1">{errors.city.message}</p>
                      )}
                    </div>

                    {/* Row 6: District */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">
                        District
                      </label>
                      <select
                        {...register('district')}
                        className={inputClass(!!errors.district)}
                        defaultValue=""
                      >
                        <option value="" disabled>
                          Select your district
                        </option>
                        {SRI_LANKA_DISTRICTS.map((d) => (
                          <option key={d} value={d}>
                            {d}
                          </option>
                        ))}
                      </select>
                      {errors.district && (
                        <p className="text-red-500 text-xs mt-1">{errors.district.message}</p>
                      )}
                    </div>

                    {/* Row 7: Postal Code */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">
                        Postal Code{' '}
                        <span className="text-gray-400 font-normal">(optional)</span>
                      </label>
                      <input
                        {...register('postalCode')}
                        className={inputClass(false)}
                        placeholder="10100"
                      />
                    </div>
                  </div>
                </div>

                {/* SECTION B — Payment Method */}
                <div className="rounded-2xl bg-white border border-gray-100 shadow-sm p-6 sm:p-8">
                  <h2 className="font-playfair text-xl font-bold text-brand-900 mb-6">
                    Payment Method
                  </h2>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* PayHere Card */}
                    <button
                      type="button"
                      onClick={() => setPaymentMethod('payhere')}
                      className={`relative flex items-start gap-4 rounded-2xl border-2 p-5 text-left transition-all ${
                        paymentMethod === 'payhere'
                          ? 'border-brand-500 bg-brand-50'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <div className="flex-shrink-0 mt-0.5">
                        <ShieldCheck className="h-6 w-6 text-brand-600" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-semibold text-brand-900 text-sm">
                            Pay Online — Card / Bank
                          </span>
                        </div>
                        <p className="text-xs text-gray-500 mb-2">
                          Visa, Mastercard, Amex, internet banking
                        </p>
                        <span className="inline-flex items-center rounded-full bg-green-50 text-green-700 text-[10px] font-semibold px-2 py-0.5 border border-green-200">
                          Recommended
                        </span>
                      </div>
                      {/* Radio indicator */}
                      <div
                        className={`absolute top-4 right-4 w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                          paymentMethod === 'payhere'
                            ? 'border-brand-500'
                            : 'border-gray-300'
                        }`}
                      >
                        {paymentMethod === 'payhere' && (
                          <div className="w-2 h-2 rounded-full bg-brand-500" />
                        )}
                      </div>
                    </button>

                    {/* COD Card */}
                    <button
                      type="button"
                      onClick={() => setPaymentMethod('cod')}
                      className={`relative flex items-start gap-4 rounded-2xl border-2 p-5 text-left transition-all ${
                        paymentMethod === 'cod'
                          ? 'border-gold-400 bg-gold-100/30'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <div className="flex-shrink-0 mt-0.5">
                        <Banknote className="h-6 w-6 text-brand-600" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-semibold text-brand-900 text-sm">
                            Cash on Delivery
                          </span>
                        </div>
                        <p className="text-xs text-gray-500 mb-2">
                          Pay when your order arrives at your door
                        </p>
                        <span className="inline-flex items-center rounded-full bg-amber-50 text-amber-700 text-[10px] font-semibold px-2 py-0.5 border border-amber-200">
                          Available islandwide
                        </span>
                      </div>
                      <div
                        className={`absolute top-4 right-4 w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                          paymentMethod === 'cod'
                            ? 'border-gold-400'
                            : 'border-gray-300'
                        }`}
                      >
                        {paymentMethod === 'cod' && (
                          <div className="w-2 h-2 rounded-full bg-gold-400" />
                        )}
                      </div>
                    </button>
                  </div>
                </div>

                {/* SECTION C — Place Order */}
                <button
                  type="submit"
                  disabled={isProcessing}
                  className="w-full flex items-center justify-center gap-2 bg-gold-400 hover:bg-gold-300 text-brand-900 font-semibold rounded-full px-6 py-4 transition-all duration-200 hover:scale-[1.02] active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed text-base"
                >
                  {isProcessing ? (
                    <>
                      <Loader2 className="h-5 w-5 animate-spin" />
                      Processing…
                    </>
                  ) : (
                    'Place Order →'
                  )}
                </button>
              </form>
            </motion.div>

            {/* Right Column — Desktop Order Summary */}
            <div className="hidden lg:block lg:col-span-2">
              <div className="sticky top-24">
                <OrderSummaryCard subtotal={totalPrice} hideCheckoutButton />

                {/* Mini cart items list */}
                <div className="mt-4 rounded-2xl bg-white border border-gray-100 shadow-sm p-5">
                  <h4 className="text-sm font-semibold text-brand-900 mb-3">
                    Items ({items.length})
                  </h4>
                  <div className="space-y-3">
                    {items.map((item) => (
                      <div
                        key={item.product.id}
                        className="flex items-center gap-3 text-sm"
                      >
                        <span className="text-lg">{item.product.emoji}</span>
                        <span className="flex-1 text-gray-700 truncate">
                          {item.product.name}
                        </span>
                        <span className="text-gray-400">×{item.quantity}</span>
                        <span className="font-semibold text-brand-700">
                          LKR {(item.product.price * item.quantity).toLocaleString()}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* COD Confirmation Modal */}
      <AnimatePresence>
        {showCodModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center"
            onClick={() => setShowCodModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 300, damping: 25 }}
              className="rounded-2xl bg-white p-8 max-w-sm w-full mx-4 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <h3 className="font-playfair text-xl font-bold text-brand-900 mb-3">
                Confirm your order
              </h3>
              <p className="text-gray-600 text-sm mb-6">
                You&apos;ll pay{' '}
                <span className="font-bold text-brand-900">
                  LKR {orderTotal.toLocaleString()}
                </span>{' '}
                when your order arrives.
              </p>
              <div className="flex gap-3">
                <button
                  onClick={() => setShowCodModal(false)}
                  className="flex-1 border border-brand-600 text-brand-700 rounded-full px-6 py-3 hover:bg-brand-50 transition-all text-sm font-semibold"
                >
                  Cancel
                </button>
                <button
                  onClick={handleCodConfirm}
                  className="flex-1 bg-gold-400 hover:bg-gold-300 text-brand-900 font-semibold rounded-full px-6 py-3 transition-all duration-200 hover:scale-105 active:scale-95 text-sm"
                >
                  Confirm Order
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />
    </main>
  );
}
