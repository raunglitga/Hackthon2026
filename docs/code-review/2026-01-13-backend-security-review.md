# Code Review: Backend Security
**Ready for Production**: No (after fixes: Improving)
**Critical Issues**: 3

## Priority 1 (Must Fix) ⛔
- Hardcoded JWT secret fallbacks and incorrect token expiry. Fixed by enforcing env secrets in production, explicit HS256 algorithm, and 15m/7d expiries. See [backend/src/utils/jwt.ts](../../backend/src/utils/jwt.ts).
- Error handler logging full request bodies, risking credential leakage (passwords/tokens). Fixed by redacting sensitive keys before logging. See [backend/src/middlewares/errorHandler.ts](../../backend/src/middlewares/errorHandler.ts).
- Document download and detail endpoints allowed access to non-public files without checks. Fixed by enforcing isPublic or owner/admin, and adding path traversal prevention. See [backend/src/controllers/document.controller.ts](../../backend/src/controllers/document.controller.ts).

## Priority 2 (Should Fix) ⚠️
- File uploads lacked MIME allow-list and safe filenames. Added allowed types (PDF/PNG/JPEG), randomized sanitized filenames, and logging. See [document.controller.ts](../../backend/src/controllers/document.controller.ts).
- CORS is permissive by default (`http://localhost:3000` only), but ensure production uses strict origin allow-list via `CORS_ORIGIN`.
- Rate limiting applied globally; consider tighter limits on auth endpoints to resist brute-force attempts.

## Recommended Changes ✅
```typescript
// CORS hardening (in src/index.ts)
app.use(cors({
  origin: (origin, cb) => {
    const allow = [process.env.CORS_ORIGIN].filter(Boolean);
    if (!origin || allow.includes(origin)) return cb(null, true);
    cb(new Error('CORS blocked'));
  },
  credentials: true,
}));

// Auth: add basic login attempt rate limit (express-rate-limit)
// router.post('/auth/login', rateLimit({ windowMs: 5*60*1000, max: 20 }), login)

// Upload: expand MIME allow-list as needed and size verify
if (file.size > Number(process.env.MAX_FILE_SIZE || 10 * 1024 * 1024)) {
  throw new AppError('File too large', 413);
}
```

## Notes
- Secrets: store `JWT_SECRET` and `JWT_REFRESH_SECRET` in environment/secret manager only.
- Logging: never log plaintext credentials, tokens, or authorization headers.
- Access Control: default deny for private resources; verify role/ownership explicitly.
- Path Safety: serve files from a fixed base dir; reject paths outside it.
- Dependency Hygiene: run `npm audit` and keep `jsonwebtoken`, `helmet`, `express-rate-limit` updated.

## Conclusion
Key risks around token handling, sensitive logging, and document access have been addressed. Additional operational hardening is recommended before production (CORS allow-list, endpoint-specific rate limits, and continuous dependency auditing).