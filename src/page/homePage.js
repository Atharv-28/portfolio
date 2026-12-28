import Career from "../components/career";
import Intro from "../components/intro";
import AboutMe from "../components/aboutMe";
import Skills from "../components/skills";
import Achievements from "../components/achievements";
import Contact from "../components/contact";
import Projects from "../components/projects";
import "../App.css";

const HomePage = () => {
  return (
    <div className="home">
      <Intro />
      <AboutMe />
      <Career />
      <Projects />
      <Skills />
      <Achievements />
      <Contact />
    </div>
  );
};

export default HomePage;
