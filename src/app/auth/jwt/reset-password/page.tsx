import { Suspense } from 'react';

import { CONFIG } from 'src/config-global';

import { JwtResetPasswordView } from 'src/auth/view/jwt';

// ----------------------------------------------------------------------

export const metadata = { title: `Nova senha | ${CONFIG.appName}` };

export default function Page() {
  return (
    <Suspense>
      <JwtResetPasswordView />
    </Suspense>
  );
}
