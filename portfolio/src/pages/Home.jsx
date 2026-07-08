import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Stats from "../components/Stats";
import About from "../components/About";
import Experience from "../components/Experience";
import Projects from "../components/Projects";
import Skills from "../components/Skills";
import Education from "../components/Education";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import SectionWrapper from "../components/SectionWrapper";
const Home = () => {
  return (
    <>
      <Navbar />
      <Hero />
      <SectionWrapper>
        <Stats />
      </SectionWrapper>
      <SectionWrapper>
        <About />
      </SectionWrapper>
      <Experience/>
      <SectionWrapper>
        <Projects />
      </SectionWrapper>
        {/* <Projects/> */}

        <SectionWrapper>
        <Skills/>
        </SectionWrapper>

        <Education/>
        <Experience/>

        <SectionWrapper>
          <Contact/>
        </SectionWrapper>
        
        <Footer/>

    </>
  );
};

export default Home;