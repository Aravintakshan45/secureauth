import AuthCard from "@/components/AuthCard";
import LoginForm from "@/components/LoginForm";

export default function LoginPage() {
  return (
    <AuthCard title="Welcome back" subtitle="Log in to continue to your dashboard.">
      <LoginForm />
    </AuthCard>
  );
}
