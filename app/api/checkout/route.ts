import { NextRequest, NextResponse } from 'next/server';
import crypto from 'crypto';

interface CartItem {
  product: {
    id: string;
    name: string;
    price: number;
    weight: string;
  };
  quantity: number;
}

interface CheckoutBody {
  items: CartItem[];
  customerEmail: string;
}

function generatePayHereHash(
  merchantId: string,
  orderId: string,
  amount: string,
  currency: string,
  merchantSecret: string
): string {
  const secretHash = crypto
    .createHash('md5')
    .update(merchantSecret)
    .digest('hex')
    .toUpperCase();

  const hashString = `${merchantId}${orderId}${amount}${currency}${secretHash}`;
  return crypto.createHash('md5').update(hashString).digest('hex').toUpperCase();
}

export async function POST(request: NextRequest) {
  try {
    const body: CheckoutBody = await request.json();
    const { items, customerEmail } = body;

    if (!items || items.length === 0) {
      return NextResponse.json({ error: 'Cart is empty' }, { status: 400 });
    }

    const totalAmount = items.reduce(
      (sum, item) => sum + item.product.price * item.quantity,
      0
    );

    const orderId = `RRO-${Date.now()}-${Math.random().toString(36).slice(2, 7).toUpperCase()}`;
    const amountFormatted = totalAmount.toFixed(2);
    const currency = 'LKR';

    const useStripe = !!(process.env.STRIPE_SECRET_KEY && customerEmail.endsWith('.com'));

    if (useStripe) {
      const Stripe = (await import('stripe')).default;
      const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
        apiVersion: '2026-03-25.dahlia' as const,
      });

      const lineItems = items.map((item) => ({
        price_data: {
          currency: 'lkr',
          product_data: {
            name: `${item.product.name} (${item.product.weight})`,
          },
          unit_amount: item.product.price * 100,
        },
        quantity: item.quantity,
      }));

      const session = await stripe.checkout.sessions.create({
        payment_method_types: ['card'],
        line_items: lineItems,
        mode: 'payment',
        customer_email: customerEmail,
        success_url: `${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}/?order=success&id=${orderId}`,
        cancel_url: `${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}/?order=cancelled`,
        metadata: { orderId },
      });

      return NextResponse.json({ paymentUrl: session.url, orderId, gateway: 'stripe' });
    }

    const merchantId = process.env.PAYHERE_MERCHANT_ID || 'TEST_MERCHANT';
    const merchantSecret = process.env.PAYHERE_SECRET || 'TEST_SECRET';

    const hash = generatePayHereHash(
      merchantId,
      orderId,
      amountFormatted,
      currency,
      merchantSecret
    );

    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000';
    const isLive = process.env.PAYHERE_ENV === 'live';
    const payhereBase = isLive
      ? 'https://www.payhere.lk/pay/checkout'
      : 'https://sandbox.payhere.lk/pay/checkout';

    const itemNames = items.map((i) => `${i.product.name} x${i.quantity}`).join(', ');

    const params = new URLSearchParams({
      merchant_id: merchantId,
      return_url: `${baseUrl}/?order=success&id=${orderId}`,
      cancel_url: `${baseUrl}/?order=cancelled`,
      notify_url: `${baseUrl}/api/checkout/notify`,
      order_id: orderId,
      items: itemNames,
      currency,
      amount: amountFormatted,
      first_name: 'Customer',
      last_name: '',
      email: customerEmail,
      phone: '',
      address: '',
      city: 'Sri Lanka',
      country: 'Sri Lanka',
      hash,
    });

    const paymentUrl = `${payhereBase}?${params.toString()}`;

    return NextResponse.json({ paymentUrl, orderId, gateway: 'payhere' });
  } catch (error) {
    console.error('Checkout error:', error);
    return NextResponse.json({ error: 'Failed to create checkout session' }, { status: 500 });
  }
}
