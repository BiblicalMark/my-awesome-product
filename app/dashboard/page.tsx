import { useSession, getSession } from "next-auth/react";

export default function Dashboard() {
  const { data: session } = useSession();
  const [subs, setSubs] = useState<any>(null);

  useEffect(() => {
    if (session) {
      fetch('/api/user').then(r => r.json()).then(setSubs);
    }
  }, [session]);

  if (!session) {
    return <p>Please sign in to view your dashboard.</p>;
  }

  return (
    <div className="p-8">
      <h1>Dashboard</h1>
      <p>Welcome, {session.user?.email}</p>
      {subs && (
        <div>
          <p>Points: {subs.points}</p>
          <p>Streak: {subs.streak}</p>
          <p>Subscription: {subs.subscriptionStatus || 'none'}</p>
        </div>
      )}
    </div>
  );
}

import { useEffect, useState } from 'react';
import { useSession } from 'next-auth/react';
