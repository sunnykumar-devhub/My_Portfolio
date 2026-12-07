import ContactContainer from '../../src/Containers/ContactContainer';
import JsonLd from '../../src/Components/Common/JsonLd';
import { pageMetadata } from '../../src/lib/seo';
import { breadcrumbJsonLd } from '../../src/lib/structuredData';
import { profile } from '../../src/data/profile';

export const metadata = pageMetadata({
  title: 'Contact',
  description: `Contact Sunny Kumar, front end software engineer in ${profile.city}, ${profile.country}, about React and Next.js roles: email, LinkedIn, GitHub or download the résumé.`,
  path: '/contact',
});

const ContactPage = () => {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd('Contact', '/contact')} />
      <ContactContainer standalone />
    </>
  );
};

export default ContactPage;
