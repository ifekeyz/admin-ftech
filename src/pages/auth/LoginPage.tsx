import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import {
  AuthLayout,
  AuthHeading,
  LoginForm,
  AccountLockedDialog,
  SessionExpiringDialog,
} from '@/components/auth';

export default function LoginPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  // `?preview=locked|session` lets us review the modal states in isolation.
  // Temporary dev aid — safe to remove once flows are wired end to end.
  const preview = searchParams.get('preview');
  const [locked, setLocked] = useState(preview === 'locked');
  const [sessionExpiring, setSessionExpiring] = useState(preview === 'session');

  return (
    <>
      <Helmet>
        <title>Admin Login · Dasamonie</title>
      </Helmet>

      <AuthLayout>
        <AuthHeading
          title="Admin Login"
          subtitle="Enter your email and password to access the Dasamonie admin platform."
        />
        <LoginForm
          onSuccess={() => navigate('/verify-otp')}
          onLocked={() => setLocked(true)}
        />
      </AuthLayout>

      <AccountLockedDialog open={locked} onOpenChange={setLocked} />
      <SessionExpiringDialog
        open={sessionExpiring}
        onOpenChange={setSessionExpiring}
        onStayLoggedIn={() => setSessionExpiring(false)}
      />
    </>
  );
}
