# Scaling Infrastructure & Growth Ops

## Infrastructure

- Move from SQLite to PostgreSQL or MySQL when user base grows.
  - Update `DATABASE_URL` accordingly and run `prisma migrate deploy`.
- Add Redis for caching session data or rate limiting.
- Use a CDN (Vercel Edge functions already provide) for static assets.
- Configure database backups and monitoring (e.g. PlanetScale, Supabase).

## Growth Operations

- Implement referral/viral rewards in `/activity` or dashboard.
- Use email marketing (Mailchimp/SendGrid) for retention.
- Run A/B tests with query parameters and the analytics tracker.
- Monitor costs, churn, and ARPU; adjust pricing or acquisition channels.

## Support

- Add a `/help` or chat widget (e.g., Intercom or open-source Crisp).
- Maintain a knowledge base or FAQ.
- Ensure GDPR/CCPA compliance with data access requests (see `security-privacy.md`).
