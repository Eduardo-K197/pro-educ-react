import { Suspense } from 'react';

import { TeacherInviteView } from 'src/sections/teacher-access/teacher-invite-view';

export default function Page() {
  return (
    <Suspense>
      <TeacherInviteView />
    </Suspense>
  );
}
