import ProjectsContainer from '../../src/Containers/ProjectsContainer';
import JsonLd from '../../src/Components/Common/JsonLd';
import { pageMetadata } from '../../src/lib/seo';
import { breadcrumbJsonLd } from '../../src/lib/structuredData';

export const metadata = pageMetadata({
  title: 'Projects',
  description:
    'Case studies of production apps Sunny Kumar built frontend features for: the BSSB portal, Influency, Education Connect and Bhumi Rupantaran.',
  path: '/projects',
});

const ProjectsPage = () => {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd('Projects', '/projects')} />
      <ProjectsContainer standalone />
    </>
  );
};

export default ProjectsPage;
