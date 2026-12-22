import NotePage from '@/components/study/NotePage';

export default function Page({ params }) { return <NotePage key={params.id} id={Number(params.id)} />; }
