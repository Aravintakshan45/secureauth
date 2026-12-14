# SecureAuth Practice

A learning project demonstrating this request flow:

Browser (React) -- HTTPS --> Next.js route --> Better Auth --> Prisma ORM --> PostgreSQL

Better Auth authenticates the user. Prisma is the database adapter/ORM. PostgreSQL stores the records.

## Requirements

- Node.js 22.12+ (or Node 24+)
- PostgreSQL database
- npm
- Optional: Google Cloud OAuth credentials

## 1. Install

```bash
npm install
```

## 2. Configure PostgreSQL

Create a PostgreSQL database named `secureauth` (or choose another name).

Copy `.env.example` to `.env` and set `DATABASE_URL`:

```env
DATABASE_URL="postgresql://postgres:YOUR_PASSWORD@localhost:5432/secureauth"
BETTER_AUTH_SECRET="a-long-random-secret"
BETTER_AUTH_URL="http://localhost:3000"
GOOGLE_CLIENT_ID=""
GOOGLE_CLIENT_SECRET=""
NEXT_PUBLIC_GOOGLE_LOGIN_ENABLED="false"
```

Generate a secret:

```bash
npx auth@latest secret
```

Paste the generated value into `BETTER_AUTH_SECRET`.

Do not commit `.env` to Git.

## 3. Generate and migrate the database

This project includes the standard Better Auth Prisma models in `prisma/schema.prisma`.

```bash
npx prisma generate
npx prisma migrate dev --name init_auth
```

The first command generates Prisma Client code. The second creates the database tables and applies the migration.

If you change Better Auth options or add Better Auth plugins that require extra fields, regenerate/review the schema using:

```bash
npx auth@latest generate
```

Review the schema diff before accepting changes, then migrate and regenerate Prisma Client.

## 4. Start Next.js

```bash
npm run dev
```

Open:

- http://localhost:3000
- http://localhost:3000/signup
- http://localhost:3000/login
- http://localhost:3000/dashboard

Try creating an account, logging out, logging in again, and opening `/dashboard` in a private browser window. The dashboard should redirect to login when there is no session.

## 5. Inspect PostgreSQL

```bash
npx prisma studio
```

Look at the `user`, `session`, `account`, and `verification` tables.

## 6. Enable Google OAuth (optional)

In Google Cloud Console, create OAuth credentials for a Web application.

For local development, set the authorized redirect URI to:

`http://localhost:3000/api/auth/callback/google`

Add the credentials to `.env` and set the public display flag:

```env
GOOGLE_CLIENT_ID="your-client-id"
GOOGLE_CLIENT_SECRET="your-client-secret"
NEXT_PUBLIC_GOOGLE_LOGIN_ENABLED="true"
```

Restart `npm run dev`. The Google button appears when the public flag is true, and Better Auth has Google enabled only when both server-side credentials are present.

For production, use your HTTPS domain in `BETTER_AUTH_URL` and register:

`https://your-domain.example/api/auth/callback/google`

## How the important files work

- `src/lib/auth.ts`: server-side Better Auth configuration; Google provider and email/password.
- `src/lib/auth-client.ts`: browser-side helpers that send HTTP requests to the Next.js auth endpoint.
- `src/app/api/auth/[...all]/route.ts`: Next.js receives Better Auth HTTP requests.
- `src/lib/prisma.ts`: creates/reuses Prisma Client and connects it to PostgreSQL using the `pg` driver adapter.
- `prisma/schema.prisma`: describes the tables Better Auth needs.
- `src/components/SignupForm.tsx`: calls `signUp.email()`; it does not write SQL.
- `src/components/LoginForm.tsx`: calls `signIn.email()`.
- `src/app/dashboard/page.tsx`: checks the session on the server before showing private content.
- `src/components/LogoutButton.tsx`: asks Better Auth to end the session.

## Practice exercises

1. Change the app name and colors in `src/app/globals.css`.
2. Add a `phone` field to the signup form. Then learn how to add a custom user field in Better Auth and regenerate/migrate the schema.
3. Add a `/profile` page that reads the current session on the server.
4. Add a `Post` Prisma model related to `User`, then create a server-only route or Server Action that only signed-in users can use.
5. Configure Google OAuth and test the redirect/callback flow.
6. Add email verification before allowing access to protected pages.

## HTTPS note

`http://localhost:3000` is normal for local development. For a deployed site, terminate TLS at your hosting platform/reverse proxy and set `BETTER_AUTH_URL` to your real `https://` origin. If PostgreSQL is hosted remotely, use the provider's TLS-enabled connection string. Never send database credentials to browser code.

This is a practice starter, not a production security audit. Before production, add email verification, password reset, rate limiting, robust input validation, monitoring, and a reviewed deployment configuration.
