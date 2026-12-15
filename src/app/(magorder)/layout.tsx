import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import MagOrderShell from "@/components/magorder/MagOrderShell";

export const dynamic = "force-dynamic";

export default async function MagOrderLayout({ children }: { children: React.ReactNode }) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session?.user) redirect("/login");
  if ((session.user as { statut?: string }).statut === "DESACTIVE") redirect("/login");
  return <MagOrderShell>{children}</MagOrderShell>;
}
