# Security & Privacy Considerations

- **Authentication:** use OAuth providers; store minimal PII in database.
- **Data storage:** SQLite for MVP, encrypt at rest; migrate to PostgreSQL for production.
- **Analytics:** track events anonymously; provide opt-out and clear privacy policy.
- **Stripe:** PCI‑compliant handling via Checkout; never store card details.
- **Policy docs:** draft `privacy.md` and `terms.md` with user rights, data usage, and contact info.

*Next steps:* schedule a formal security audit before launch.
