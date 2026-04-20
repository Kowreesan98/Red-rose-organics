export function initiatePayHerePayment(order: {
  orderId: string;
  amount: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  items: { name: string; qty: number; price: number }[];
}) {
  const MERCHANT_ID = '1227964'; // PayHere sandbox test merchant ID
  const CURRENCY = 'LKR';
  const RETURN_URL = window.location.origin + '/order-success?method=payhere';
  const CANCEL_URL = window.location.origin + '/checkout';
  const NOTIFY_URL = 'https://placeholder-notify.redroseorganics.lk/notify';

  const payment = {
    sandbox: true,
    merchant_id: MERCHANT_ID,
    return_url: RETURN_URL,
    cancel_url: CANCEL_URL,
    notify_url: NOTIFY_URL,
    order_id: order.orderId,
    items: order.items.map((i) => i.name).join(', '),
    amount: order.amount.toFixed(2),
    currency: CURRENCY,
    first_name: order.firstName,
    last_name: order.lastName,
    email: order.email,
    phone: order.phone,
    address: order.address,
    city: order.city,
    country: 'Sri Lanka',
  };

  const launch = () => window.payhere.startPayment(payment);

  if (typeof window.payhere === 'undefined') {
    const script = document.createElement('script');
    script.src = 'https://www.payhere.lk/lib/payhere.js';
    script.onload = launch;
    document.head.appendChild(script);
  } else {
    launch();
  }
}
