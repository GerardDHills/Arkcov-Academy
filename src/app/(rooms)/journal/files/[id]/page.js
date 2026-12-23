import FilePage from '@/components/journal/FilePage';

export default function Page({ params }) { return <FilePage key={params.id} id={Number(params.id)} />; }
