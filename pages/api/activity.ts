import { getSession } from "next-auth/react";
import prisma from "../../lib/prisma";

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).end();
  const session = await getSession({ req });
  if (!session?.user?.email) return res.status(401).json({ error: "Not authenticated" });

  const user = await prisma.user.findUnique({ where: { email: session.user.email } });
  if (!user) return res.status(404).json({ error: "User not found" });

  const now = new Date();
  let streak = user.streak;
  if (user.lastActive) {
    const diff = now.getTime() - new Date(user.lastActive).getTime();
    if (diff < 1000 * 60 * 60 * 24 * 2) {
      // same or next day
      streak += 1;
    } else {
      streak = 1;
    }
  } else {
    streak = 1;
  }

  const updated = await prisma.user.update({
    where: { email: session.user.email },
    data: { points: user.points + 1, streak, lastActive: now },
  });

  res.json({ message: `Points: ${updated.points}, streak: ${updated.streak}` });
}
