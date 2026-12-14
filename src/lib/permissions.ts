
import { prisma } from "@/lib/prisma";

export type Permission =
  | "CATALOGUE"
  | "COMMANDES"
  | "SUIVI"
  | "STATISTIQUES"
  | "REAPPROVISIONNEMENT"
  | "INVENTAIRE"
  | "CORBEILLE"
  | "UTILISATEURS";

export async function canAccess(
  userId: string,
  requiredPermission: Permission
): Promise<boolean> {
  const user = await prisma.user.findUnique({
    where: {
      id: userId,
    },
    select: {
      role: true,
      statut: true,
      permissions: {
        select: {
          permission: true,
        },
      },
    },
  });

  // User does not exist or has been disabled.
  if (!user || user.statut !== "ACTIF") {
    return false;
  }

  // Administrators have access to every permission.
  if (user.role === "ADMIN") {
    return true;
  }

  // Other users need the specific permission assigned to them.
  return user.permissions.some(
    (item) => item.permission === requiredPermission
  );
}

