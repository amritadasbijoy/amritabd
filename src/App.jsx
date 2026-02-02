import { useEffect } from 'react';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import WhyMe from './components/WhyMe';
import Workflow from './components/Workflow';
import Skills from './components/Skills';
import Audience from './components/Audience';
import CTA from './components/CTA';
import Footer from './components/Footer';
import './App.css';

function App() {
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
        }
      });
    }, { threshold: 0.1 });

    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
      section.classList.add('fade-in-section');
      observer.observe(section);
    });

    return () => sections.forEach(section => observer.unobserve(section));
  }, []);

  return (
    <div className="app-container">
      <Hero />
      <About />
      <Services />
      <Portfolio />
      <WhyMe />
      <Workflow />
      <Skills />
      <Audience />
      <CTA />
      <Footer />
    </div>
  );
}

export default App;
