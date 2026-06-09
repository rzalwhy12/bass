import { notFound } from 'next/navigation';
import { chapters } from '@/data/chapters';
import ChapterLayout from '@/components/ChapterLayout';

// Import all chapter page components
import KataPengantar from '@/components/chapters/KataPengantar';
import Bab1 from '@/components/chapters/Bab1';
import Bab2 from '@/components/chapters/Bab2';
import Bab3 from '@/components/chapters/Bab3';
import Bab4 from '@/components/chapters/Bab4';
import Bab5 from '@/components/chapters/Bab5';
import Bab6 from '@/components/chapters/Bab6';
import EvaluasiDasar from '@/components/chapters/EvaluasiDasar';
import Bab7 from '@/components/chapters/Bab7';
import Bab8 from '@/components/chapters/Bab8';
import Bab9 from '@/components/chapters/Bab9';
import Bab10 from '@/components/chapters/Bab10';
import Bab11 from '@/components/chapters/Bab11';
import Bab12 from '@/components/chapters/Bab12';
import EvaluasiMenengah from '@/components/chapters/EvaluasiMenengah';
import Penutup from '@/components/chapters/Penutup';

const chapterComponents = {
  'kata-pengantar': KataPengantar,
  'bab-1': Bab1,
  'bab-2': Bab2,
  'bab-3': Bab3,
  'bab-4': Bab4,
  'bab-5': Bab5,
  'bab-6': Bab6,
  'evaluasi-dasar': EvaluasiDasar,
  'bab-7': Bab7,
  'bab-8': Bab8,
  'bab-9': Bab9,
  'bab-10': Bab10,
  'bab-11': Bab11,
  'bab-12': Bab12,
  'evaluasi-menengah': EvaluasiMenengah,
  'penutup': Penutup,
};

export async function generateStaticParams() {
  return chapters
    .filter((c) => c.slug !== 'lampiran')
    .map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const chapter = chapters.find((c) => c.slug === slug);
  if (!chapter) return {};
  return {
    title: `${chapter.title} — Panduan Bass Guitar`,
    description: chapter.desc,
  };
}

export default async function ChapterPage({ params }) {
  const { slug } = await params;
  const chapter = chapters.find((c) => c.slug === slug);
  if (!chapter) notFound();

  const Content = chapterComponents[slug];
  if (!Content) notFound();

  return (
    <ChapterLayout chapter={chapter}>
      <Content />
    </ChapterLayout>
  );
}
