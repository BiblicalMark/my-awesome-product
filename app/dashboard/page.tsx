import { useSession, getSession } from "next-auth/react";

export default function Dashboard() {
  const { data: session } = useSession();

  if (!session) {
    return <p>Please sign in to view your dashboard.</p>;
  }

  return (
    <div className="p-8">
      <h1>Dashboard</h1>
      <p>Welcome, {session.user?.email}</p>
      {/* Display subscription status or other user info here */}
    </div>
  );
}
