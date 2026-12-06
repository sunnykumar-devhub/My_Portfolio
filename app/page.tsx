import HomeContainer from '../src/Containers/HomeContainer';
import JsonLd from '../src/Components/Common/JsonLd';
import { profilePageJsonLd } from '../src/lib/structuredData';

// Metadata for the home page is the root layout's default
const HomePage = () => {
  return (
    <>
      <JsonLd data={profilePageJsonLd('/')} />
      <HomeContainer />
    </>
  );
};

export default HomePage;
