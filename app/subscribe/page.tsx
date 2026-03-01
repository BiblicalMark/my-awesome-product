import { useSession } from "next-auth/react";
import { useState } from "react";

export default function SubscribePage() {
  const { data: session } = useSession();
  const [loading, setLoading] = useState(false);

  const startSubscription = async () => {
    setLoading(true);
    const res = await fetch('/api/stripe/checkout', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ priceId: process.env.NEXT_PUBLIC_STRIPE_PRICE_ID })
    });
    const data = await res.json();
    if (data.url) window.location.href = data.url;
    setLoading(false);
  };

  if (!session) return <p>Please sign in to subscribe.</p>;

  return (
    <div className="p-8">
      <h1>Subscribe</h1>
      <button onClick={startSubscription} disabled={loading} className="mt-4 p-2 bg-blue-500 text-white rounded">
        {loading ? 'Redirecting...' : 'Start subscription'}
      </button>
    </div>
  );
}
