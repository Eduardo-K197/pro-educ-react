import { FinanceModuleGate } from 'src/sections/financial/finance-module-gate';

// ----------------------------------------------------------------------

type Props = {
  children: React.ReactNode;
};

export default function Layout({ children }: Props) {
  return <FinanceModuleGate>{children}</FinanceModuleGate>;
}
