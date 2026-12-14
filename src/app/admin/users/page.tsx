
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export default async function AdminUsersPage() {
  // 1. Check the login session.
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect("/login");
  }

  // 2. Verify administrator role and account status.
  const admin = await prisma.user.findUnique({
    where: {
      id: session.user.id,
    },
    select: {
      role: true,
      statut: true,
    },
  });

  if (!admin || admin.role !== "ADMIN" || admin.statut !== "ACTIF") {
    redirect("/dashboard");
  }

  // 3. Retrieve registered users.
  const users = await prisma.user.findMany({
    select: {
      id: true,
      username: true,
      name: true,
      email: true,
      role: true,
      statut: true,
      permissions: {
        select: {
          permission: true,
        },
      },
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  // 4. Render the administration page.
  return (
    <main className="dashboard-page">
      <section className="dashboard-card">
        <p className="eyebrow">
          SECUREAUTH / ADMINISTRATION
        </p>

        <h1>User management</h1>

        <p className="muted">
          Manage registered users, roles, status and permissions.
        </p>

        <div className="explain-panel">
          <strong>Registered users: {users.length}</strong>
        </div>

        {users.length === 0 ? (
          <p className="muted">
            No users have registered yet.
          </p>
        ) : (
          users.map((user) => (
            <div className="admin-user-card" key={user.id}>
              <div className="admin-user-info">
                <strong>{user.name}</strong>
                <p>@{user.username}</p>
                <p>{user.email}</p>
              </div>

              <div className="admin-user-meta">
                <p>
                  Role
                  <strong>{user.role}</strong>
                </p>

                <p>
                  Status
                  <strong>{user.statut}</strong>
                </p>

                <p>
                  Permissions
                  <strong>
                    {user.role === "ADMIN"
                      ? "All permissions"
                      : user.permissions.length > 0
                        ? user.permissions
                            .map((item) => item.permission)
                            .join(", ")
                        : "None assigned"}
                  </strong>
                </p>
              </div>
            </div>
          ))
        )}
      </section>
    </main>
  );
}

