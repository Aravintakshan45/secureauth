
"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { signIn, signUp } from "@/lib/auth-client";

export default function SignupForm() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setBusy(true);

    const form = new FormData(event.currentTarget);

    const name = String(form.get("name") ?? "").trim();
    const username = String(form.get("username") ?? "")
      .trim()
      .toLowerCase();
    const email = String(form.get("email") ?? "")
      .trim()
      .toLowerCase();
    const password = String(form.get("password") ?? "");

    try {
      const result = await signUp.email({
        name,
        username,
        email,
        password,
        callbackURL: "/dashboard",
      });

      if (result.error) {
        setError(result.error.message ?? "Could not create your account.");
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
      setError("Google sign-up could not be started.");
    }
  }

  return (
    <>
      <form className="form" onSubmit={handleSubmit}>
        <label>
          Full name
          <input
            name="name"
            type="text"
            placeholder="Jane Smith"
            autoComplete="name"
            required
          />
        </label>

        <label>
          Username
          <input
            name="username"
            type="text"
            placeholder="janesmith"
            autoComplete="username"
            minLength={3}
            maxLength={30}
            required
          />
        </label>

        <label>
          Email address
          <input
            name="email"
            type="email"
            placeholder="jane@example.com"
            autoComplete="email"
            required
          />
        </label>

        <label>
          Password
          <input
            name="password"
            type="password"
            placeholder="At least 8 characters"
            autoComplete="new-password"
            minLength={8}
            maxLength={128}
            required
          />
        </label>

        {error && (
          <p className="error" role="alert">
            {error}
          </p>
        )}

        <button className="primary-button" disabled={busy}>
          {busy ? "Creating account..." : "Create account"}
        </button>
      </form>

      {process.env.NEXT_PUBLIC_GOOGLE_LOGIN_ENABLED === "true" && (
        <button
          className="secondary-button"
          type="button"
          onClick={handleGoogle}
        >
          Continue with Google
        </button>
      )}

      <p className="switch-link">
        Already have an account? <Link href="/login">Log in</Link>
      </p>
    </>
  );
}

