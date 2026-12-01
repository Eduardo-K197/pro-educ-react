import { AuthSplitLayout } from 'src/layouts/auth-split';

// ----------------------------------------------------------------------

type Props = {
  children: React.ReactNode;
};

/** Sem GuestGuard: aqui o usuário já está logado, mas precisa trocar a senha antes de entrar. */
export default function Layout({ children }: Props) {
  return (
    <AuthSplitLayout section={{ title: 'Primeiro acesso ao Proeduc' }}>{children}</AuthSplitLayout>
  );
}
