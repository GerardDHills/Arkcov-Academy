import { Suspense } from 'react';
import Walkthrough from '@/components/walkthrough/Walkthrough';

export const metadata = {
  title: 'Campus Walkthrough — Arkcov Academy',
  description: 'Walk the Arkcov Academy campus at BodyWorld with Nazareth, an upperclassman scholar, and step inside every building’s classrooms.',
};

export default function WalkthroughPage() {
  return (
    <Suspense fallback={null}>
      <Walkthrough />
    </Suspense>
  );
}
