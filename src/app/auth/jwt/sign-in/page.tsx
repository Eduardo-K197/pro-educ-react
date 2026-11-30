import { JwtSignInView } from 'src/auth/view/jwt';

// ----------------------------------------------------------------------

export const metadata = { title: "Entrar no painel" };

export default function Page() {
  return <JwtSignInView />;
}
