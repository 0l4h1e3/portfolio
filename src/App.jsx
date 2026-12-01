import './styles/common.css';
import './styles/home.css';
import './styles/about.css';
import './styles/works.css';
import './styles/contact.css';
import './styles/plan.css';
import './styles/responsive.css';

import Nav from './components/Nav';
import DepthRuler from './components/DepthRuler';
import SnowCanvas from './components/SnowCanvas';
import Home from './components/Home';
import About from './components/About';
import Works from './components/Works';
import Contact from './components/Contact';
import JellyCursor from './components/JellyCursor';
import TopButton from './components/TopButton';
import PlanModal from './components/PlanModal';
import { useOceanScroll } from './hooks/useOceanScroll';

export default function App() {
  useOceanScroll();

  return (
    <>
      <Nav />
      <DepthRuler />
      <SnowCanvas />

      <Home />
      <div className="page-transition transition-home-about" aria-hidden="true" />

      <About />
      <div className="page-transition transition-about-works" aria-hidden="true" />

      <Works />
      <div className="page-transition transition-works-contact" aria-hidden="true" />

      <Contact />

      <JellyCursor />
      <TopButton />
      <PlanModal />
    </>
  );
}
