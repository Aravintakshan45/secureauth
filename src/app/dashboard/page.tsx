import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import MagOrderDashboard from "@/components/magorder/MagOrderDashboard";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session?.user) redirect("/login");

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: { statut: true },
  });

  if (!user || user.statut !== "ACTIF") redirect("/login");

  return <MagOrderDashboard />;
}
