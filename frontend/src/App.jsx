
import './App.css';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Hero from './components/Hero';
import About from './sections/About';
import Services from './sections/Services';
import Skills from './sections/Skills';
import Projects from './sections/Projects';
import Testimonials from './sections/Testimonials';
import Contact from './sections/Contact';

function App() {
  return (
    <div className="portfolio">

      <Navbar />

      <main>

        <Hero />

        <About />

        <Services />

        <Skills />

        <Projects />

        <Testimonials />

        <Contact />


      </main>


      <Footer>
        © 2026 Ayan Sharma. All Rights Reserved.
      </Footer>

    </div>
  );
}

export default App;
