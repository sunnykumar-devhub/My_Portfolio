import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import CaseStudyContainer from '../../../src/Containers/CaseStudyContainer';
import JsonLd from '../../../src/Components/Common/JsonLd';
import { caseStudies } from '../../../src/data/profile';
import { pageMetadata } from '../../../src/lib/seo';
import { breadcrumbJsonLd } from '../../../src/lib/structuredData';

// Every case study is known at build time: prerender them all and 404 any other slug
export const dynamicParams = false;

export const generateStaticParams = () => caseStudies.map((study) => ({ slug: study.slug }));

function findStudy(slug: string) {
  const study = caseStudies.find((item) => item.slug === slug);
  if (!study) notFound();
  return study;
}

export const generateMetadata = async ({ params }: PageProps<'/projects/[slug]'>): Promise<Metadata> => {
  const study = findStudy((await params).slug);
  return pageMetadata({
    title: `${study.title} case study`,
    description: study.searchDescription,
    path: `/projects/${study.slug}`,
  });
};

const CaseStudyPage = async ({ params }: PageProps<'/projects/[slug]'>) => {
  const study = findStudy((await params).slug);
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(study.title, `/projects/${study.slug}`, { name: 'Projects', path: '/projects' })} />
      <CaseStudyContainer study={study} />
    </>
  );
};

export default CaseStudyPage;
