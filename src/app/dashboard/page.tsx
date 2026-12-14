
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import LogoutButton from "@/components/LogoutButton";

export default async function DashboardPage() {
  // 1. Verify the login session.
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect("/login");
  }

  // 2. Retrieve the logged-in user's information.
  const user = await prisma.user.findUnique({
    where: {
      id: session.user.id,
    },
    select: {
      name: true,
      email: true,
      role: true,
      statut: true,
    },
  });

  // 3. Check whether the account is active.
  if (!user || user.statut !== "ACTIF") {
    redirect("/login");
  }

  // 4. Display the dashboard.
  return (
    <main className="dashboard-page">
      <section className="dashboard-card">
        <p className="eyebrow">
          SECUREAUTH / DASHBOARD
        </p>

        <h1>Welcome, {user.name}!</h1>

        <p className="muted">
          You are successfully signed in.
        </p>

        <div className="user-panel">
          <div className="avatar">
            {user.name.slice(0, 1).toUpperCase()}
          </div>

          <div>
            <strong>{user.name}</strong>
            <p className="muted">{user.email}</p>
            <p className="muted">Role: {user.role}</p>
            <p className="muted">Status: {user.statut}</p>
          </div>
        </div>

        <div className="explain-panel">
          <strong>Account verification successful</strong>
          <p>
            Better Auth verified your session.
            SecureAuth checked your account status
            and retrieved your role from PostgreSQL.
          </p>
        </div>

        {user.role === "ADMIN" && (
          <a href="/admin/users" className="admin-link">
            Manage users
          </a>
        )}

        <LogoutButton />
      </section>
    </main>
  );
}

