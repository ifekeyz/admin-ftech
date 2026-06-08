import { useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { AuthLayout, AuthHeading, VerifyOtpForm } from '@/components/auth';

export default function VerifyOtpPage() {
  const navigate = useNavigate();

  return (
    <>
      <Helmet>
        <title>Verify Your Identity · Dasamonie</title>
      </Helmet>

      <AuthLayout>
        <AuthHeading
          title="Verify Your Identity"
          subtitle="Enter the one-time passcode sent to your registered device to continue."
        />
        <VerifyOtpForm onSuccess={() => navigate('/')} />
      </AuthLayout>
    </>
  );
}
