"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { signOut } from "@/lib/auth-client";

export default function LogoutButton() {
  const router = useRouter();
  const [busy, setBusy] = useState(false);

  async function handleLogout() {
    setBusy(true);
    await signOut({
      fetchOptions: {
        onSuccess: () => {
          router.push("/login");
          router.refresh();
        },
      },
    });
    setBusy(false);
  }

  return (
    <button className="secondary-button" onClick={handleLogout} disabled={busy}>
      {busy ? "Signing out..." : "Sign out"}
    </button>
  );
}
