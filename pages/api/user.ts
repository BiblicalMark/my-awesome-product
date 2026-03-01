import { getSession } from "next-auth/react";
import prisma from "../../lib/prisma";

export default async function handler(req, res) {
  const session = await getSession({ req });
  if (!session || !session.user?.email) {
    return res.status(401).json({ error: "Not authenticated" });
  }
  const user = await prisma.user.findUnique({
    where: { email: session.user.email },
    include: { subscriptions: true },
  });
  if (!user) return res.status(404).json({ error: "User not found" });
  const subscriptionStatus = user.subscriptions[0]?.status || null;
  res.json({
    email: user.email,
    points: user.points,
    streak: user.streak,
    subscriptionStatus,
  });
}
