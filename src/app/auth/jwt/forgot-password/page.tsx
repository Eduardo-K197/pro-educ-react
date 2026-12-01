import { Suspense } from 'react';

import { CONFIG } from 'src/config-global';

import { JwtForgotPasswordView } from 'src/auth/view/jwt';

// ----------------------------------------------------------------------

export const metadata = { title: `Esqueceu a senha? | ${CONFIG.appName}` };

export default function Page() {
  return (
    <Suspense>
      <JwtForgotPasswordView />
    </Suspense>
  );
}
