import React, { useEffect } from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import Challenges from '../components/Challenges';
import Approach from '../components/Approach';
import Strengths from '../components/Strengths';
import Industries from '../components/Industries';
import Process from '../components/Process';
import Selection from '../components/Selection';
import FAQ from '../components/FAQ';
import Guarantee from '../components/Guarantee';
import About from '../components/About';
import Team from '../components/Team';
import CTA from '../components/CTA';
import Footer from '../components/Footer';
import ScrollToTop from '../components/ScrollToTop';

const HomePage = () => {
  useEffect(() => {
    // Smooth scroll behavior
    document.documentElement.style.scrollBehavior = 'smooth';
    
    // Intersection Observer for scroll animations
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-in');
        }
      });
    }, observerOptions);

    // Observe all sections
    const sections = document.querySelectorAll('.scroll-animate');
    sections.forEach(section => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <Hero />
      <Challenges />
      <Approach />
      <Strengths />
      <Industries />
      <Process />
      <Selection />
      <FAQ />
      <Guarantee />
      <About />
      <Team />
      <CTA />
      <Footer />
      <ScrollToTop />
    </div>
  );
};

export default HomePage;
