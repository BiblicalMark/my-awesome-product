# Beta Deployment & Feedback

1. **Push code to GitHub** (already done).
2. **Connect repository to Vercel**: visit https://vercel.com/new and choose the repo.
   - Set environment variables (from `.env`) in Vercel's project settings.
   - Enable automatic deployments on push to `main`.
3. **Invite beta users** via a simple landing page or shareable link.
4. **Collect feedback** with Google Forms, hotjar, or built-in analytics tracking.
5. **Monitor key metrics**: DAU, session duration, conversion, churn.

Use the `/activity` page to test retention hooks during beta; refine point/streak logic
based on user behavior.
