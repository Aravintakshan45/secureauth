import AuthCard from "@/components/AuthCard";
import SignupForm from "@/components/SignupForm";

export default function SignupPage() {
  return (
    <AuthCard title="Create your account" subtitle="Start by creating a SecureAuth practice account.">
      <SignupForm />
    </AuthCard>
  );
}
