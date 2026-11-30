import type { Metadata } from 'next';

import Box from '@mui/material/Box';

// ----------------------------------------------------------------------

export const metadata: Metadata = { title: 'Acesso do professor', robots: { index: false, follow: false } };

type Props = {
  children: React.ReactNode;
};

export default function Layout({ children }: Props) {
  return <Box sx={{ minHeight: '100vh', bgcolor: 'background.neutral', px: 2, py: { xs: 3, sm: 6 } }}>{children}</Box>;
}
