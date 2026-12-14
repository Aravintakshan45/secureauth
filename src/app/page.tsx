import Link from "next/link";

export default function HomePage() {
  return (
    <main className="landing-page">
      <nav className="top-nav">
        <Link className="brand" href="/">SecureAuth</Link>
        <div className="nav-links">
          <Link href="/login">Log in</Link>
          <Link className="nav-cta" href="/signup">Create account</Link>
        </div>
      </nav>

      <section className="hero">
        <p className="eyebrow">LEARN AUTHENTICATION BY BUILDING</p>
        <h1>Understand every step of a secure login.</h1>
        <p className="hero-copy">A hands-on Next.js project connecting Better Auth, Prisma ORM and PostgreSQL.</p>
        <div className="hero-actions">
          <Link className="primary-link" href="/signup">Create a practice account</Link>
          <Link className="text-link" href="/login">I already have an account</Link>
        </div>
      </section>

      <section className="steps-grid">
        <article><span>01</span><h2>React</h2><p>Collects the user's signup or login details.</p></article>
        <article><span>02</span><h2>Better Auth</h2><p>Checks credentials and manages sessions.</p></article>
        <article><span>03</span><h2>Prisma</h2><p>Runs type-safe database operations.</p></article>
        <article><span>04</span><h2>PostgreSQL</h2><p>Stores users, accounts and sessions.</p></article>
      </section>
    </main>
  );
}
