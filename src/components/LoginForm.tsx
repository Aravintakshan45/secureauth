"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { signIn } from "@/lib/auth-client";

export default function LoginForm() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setBusy(true);

    const form = new FormData(event.currentTarget);
    const email = String(form.get("email") ?? "").trim().toLowerCase();
    const password = String(form.get("password") ?? "");

    try {
      const result = await signIn.email({
        email,
        password,
        callbackURL: "/dashboard",
      });

      if (result.error) {
        setError(result.error.message ?? "Email or password is incorrect.");
        return;
      }

      router.push("/dashboard");
      router.refresh();
    } catch {
      setError("The request failed. Check your connection and try again.");
    } finally {
      setBusy(false);
    }
  }

  async function handleGoogle() {
    setError("");
    try {
      await signIn.social({
        provider: "google",
        callbackURL: "/dashboard",
      });
    } catch {
      setError("Google login could not be started.");
    }
  }

  return (
    <>
      <form className="form" onSubmit={handleSubmit}>
        <label>
          Email address
          <input name="email" type="email" placeholder="jane@example.com" autoComplete="email" required />
        </label>
        <label>
          Password
          <input name="password" type="password" placeholder="Your password" autoComplete="current-password" required />
        </label>
        {error && <p className="error" role="alert">{error}</p>}
        <button className="primary-button" disabled={busy}>
          {busy ? "Signing in..." : "Log in"}
        </button>
      </form>

      {process.env.NEXT_PUBLIC_GOOGLE_LOGIN_ENABLED === "true" && (
        <button className="secondary-button" type="button" onClick={handleGoogle}>
          Continue with Google
        </button>
      )}

      <p className="switch-link">
        New here? <Link href="/signup">Create an account</Link>
      </p>
    </>
  );
}
