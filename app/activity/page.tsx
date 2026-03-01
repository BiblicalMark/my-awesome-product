import { useSession } from "next-auth/react";
import { useState } from "react";

export default function ActivityPage() {
  const { data: session } = useSession();
  const [message, setMessage] = useState<string | null>(null);

  const doActivity = async () => {
    const res = await fetch('/api/activity', { method: 'POST' });
    const data = await res.json();
    setMessage(data.message);
  };

  if (!session) return <p>Please sign in to participate.</p>;

  return (
    <div className="p-8">
      <h1>Do the core activity</h1>
      <button onClick={doActivity} className="p-2 bg-green-500 text-white">
        Complete action
      </button>
      {message && <p className="mt-4">{message}</p>}
    </div>
  );
}
