import Link from "next/link";

export default function AuthCard({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  return (
    <main className="auth-page">
      <section className="auth-card">
        <Link className="brand" href="/">SecureAuth</Link>
        <h1>{title}</h1>
        <p className="muted">{subtitle}</p>
        {children}
      </section>
      <p className="page-note">A learning project built with Next.js, Better Auth, Prisma and PostgreSQL.</p>
    </main>
  );
}
