import type { Metadata } from 'next';

// ----------------------------------------------------------------------

/** Login, cadastro e troca de senha: fora do Google. */
export const metadata: Metadata = { robots: { index: false, follow: false } };

type Props = {
  children: React.ReactNode;
};

export default function Layout({ children }: Props) {
  return children;
}
