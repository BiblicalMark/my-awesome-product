import NextAuth from "next-auth";
import GitHubProvider from "next-auth/providers/github";
import { PrismaAdapter } from "@next-auth/prisma-adapter";
import prisma from "../../../lib/prisma";
import { NextApiRequest, NextApiResponse } from "next";
import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, { apiVersion: "2024-08-01" });

export default NextAuth({
  adapter: PrismaAdapter(prisma),
  providers: [
    GitHubProvider({
      clientId: process.env.GITHUB_ID!,
      clientSecret: process.env.GITHUB_SECRET!
    })
    // add others (Google, email, etc.) as desired
  ],
  callbacks: {
    async session({ session, user }) {
      // expose user.id on the client
      if (session.user) session.user.id = user.id;
      return session;
    }
  }
});

// e.g. app/page.tsx
import { getSession, useSession, signIn, signOut } from "next-auth/react";

export default function Home() {
  const { data: session } = useSession();
  return (
    <main className="p-8">
      <h1>Welcome to the addictive prototype</h1>
      {session ? (
        <>
          <p>Signed in as {session.user?.email}</p>
          <button onClick={() => signOut()}>Sign out</button>
        </>
      ) : (
        <button onClick={() => signIn("github")}>Sign in with GitHub</button>
      )}
    </main>
  );
}

// e.g. app/api/stripe/create-checkout-session/route.ts
export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") return res.status(405).end();
  const { priceId } = req.body;
  const session = await stripe.checkout.sessions.create({
    mode: "subscription",
    payment_method_types: ["card"],
    line_items: [{ price: priceId, quantity: 1 }],
    success_url: `${process.env.NEXTAUTH_URL}/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${process.env.NEXTAUTH_URL}/cancel`,
  });
  res.json({ url: session.url });
}

// lib/analytics.ts
export function track(event: string, data?: Record<string, any>) {
  // send to a logging service / third-party or simply console.log for now
  if (process.env.NODE_ENV === "production") {
    // integrate with Segment/Amplitude/Matomo etc.
  }
  console.log("TRACK", event, data);
}