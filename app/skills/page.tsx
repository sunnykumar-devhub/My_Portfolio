import SkillsContainer from '../../src/Containers/SkillsContainer';
import JsonLd from '../../src/Components/Common/JsonLd';
import { pageMetadata } from '../../src/lib/seo';
import { breadcrumbJsonLd } from '../../src/lib/structuredData';

export const metadata = pageMetadata({
  title: 'Skills',
  description:
    'Sunny Kumar’s frontend stack: React, Next.js, TypeScript, Redux Toolkit and RTK Query, Material UI, Tailwind CSS, SCSS Modules and tooling.',
  path: '/skills',
});

const SkillsPage = () => {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd('Skills', '/skills')} />
      <SkillsContainer standalone />
    </>
  );
};

export default SkillsPage;
