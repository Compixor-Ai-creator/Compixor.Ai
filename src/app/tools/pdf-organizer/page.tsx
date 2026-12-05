import { Suspense } from 'react';
import PdfOrganizerClient from './pdf-organizer-client';
import ToolGuideLink from '@/components/ToolGuideLink';

function OrganizerClientWrapper({
  searchParams,
}: {
  searchParams?: { tab?: string };
}) {
  const initialTab = searchParams?.tab === 'split' ? 'split' : 'merge';
  return <PdfOrganizerClient initialTab={initialTab} />;
}

export default function PdfOrganizerPage({
  searchParams,
}: {
  searchParams?: { tab?: string };
}) {
  return (
    <>
      <Suspense fallback={<div className="min-h-screen" />}>
        <OrganizerClientWrapper searchParams={searchParams} />
      </Suspense>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <ToolGuideLink toolHref="/tools/pdf-organizer" />
      </div>
    </>
  );
}
