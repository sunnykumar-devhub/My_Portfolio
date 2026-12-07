import AboutDetailedContainer from '../../src/Containers/AboutDetailedContainer';
import JsonLd from '../../src/Components/Common/JsonLd';
import { pageMetadata } from '../../src/lib/seo';
import { breadcrumbJsonLd, profilePageJsonLd } from '../../src/lib/structuredData';
import { profile } from '../../src/data/profile';

export const metadata = pageMetadata({
  title: 'About',
  description:
    `About Sunny Kumar, a front end software engineer in ${profile.city}, ${profile.country}: how he works, experience at Codebucket Solutions, skills, education and certifications.`,
  path: '/about',
});

const AboutPage = () => {
  return (
    <>
      <JsonLd data={profilePageJsonLd('/about')} />
      <JsonLd data={breadcrumbJsonLd('About', '/about')} />
      <AboutDetailedContainer />
    </>
  );
};

export default AboutPage;
