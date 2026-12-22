import Checkup from '@/components/study/Checkup';

export default function Page({ searchParams }) { return <Checkup key={searchParams.topic || ''} topic={searchParams.topic || ''} />; }
