import type { Metadata } from 'next';

import { GrowthFunnelView } from 'src/sections/growth/view';

// ----------------------------------------------------------------------

export const metadata: Metadata = { title: 'Growth - Funil' };

/** A entrada do Growth mostra o funil (redirect() aqui quebrava o roteador no cliente: React #310). */
export default function Page() {
  return <GrowthFunnelView />;
}
