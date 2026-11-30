import type { Metadata } from 'next';

import { TeacherProfileView } from 'src/sections/teacher-access/teacher-profile-view';

export const metadata: Metadata = { title: 'Meu perfil' };

export default function Page() {
  return <TeacherProfileView />;
}
