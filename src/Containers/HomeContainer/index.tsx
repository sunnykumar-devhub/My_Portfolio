import Hero from '../HeroContainer';
import About from '../AboutContainer';
import Services from '../ServicesContainer';
import Skills from '../SkillsContainer';
import Experience from '../ExperienceContainer';
import Projects from '../ProjectsContainer';
import Contact from '../ContactContainer';

const HomeContainer: React.FC = () => {
  return (
    <>
      <Hero />
      <About />
      <Projects />
      <Experience />
      <Services />
      <Skills />
      <Contact />
    </>
  );
};

export default HomeContainer;
