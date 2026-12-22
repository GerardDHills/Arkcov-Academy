import Review from '@/components/study/Review';

export default function Page({ searchParams }) {
  return <Review key={JSON.stringify(searchParams)} topic={searchParams.topic || ''} note={searchParams.note || ''} all={searchParams.all === '1'} />;
}
