import SimResults from '@/components/sim/SimResults';

export const metadata = { title: 'Simulation results | Arkcov Academy' };

export default function SimResultsPage({ params }) {
  return <SimResults id={params.id} />;
}
