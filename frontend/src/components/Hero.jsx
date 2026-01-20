import React from 'react';
import { Button } from './ui/button';
import { ArrowRight, CheckCircle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { content } from '../data/content';

const Hero = () => {
  const { language } = useLanguage();
  const t = content[language].hero;

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-gray-50 via-white to-teal-50">
      {/* Decorative background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 right-10 w-96 h-96 bg-teal-200/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-blue-200/20 rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="scroll-animate opacity-0 translate-y-8 space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
                <span className="text-gray-900">{t.headline.split(',')[0]},</span>
                <br />
                <span className="text-gray-900">{t.headline.split(',')[1]},</span>
                <br />
                <span className="relative inline-block">
                  <span className="text-teal-600">{t.headline.split(',')[2]}</span>
                  <div className="absolute -bottom-2 left-0 w-full h-3 bg-teal-200/50 -z-10"></div>
                </span>
              </h1>
              <p className="text-lg sm:text-xl text-gray-600 leading-relaxed max-w-2xl">
                {t.subheadline}
              </p>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                onClick={scrollToContact}
                size="lg"
                className="bg-teal-600 hover:bg-teal-700 text-white px-8 py-6 text-lg transition-all hover:scale-105 hover:shadow-xl"
              >
                {t.cta1}
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </div>

            {/* Secondary CTA */}
            <div className="flex items-start space-x-3 p-4 bg-white/80 backdrop-blur-sm rounded-lg border border-teal-100 shadow-sm">
              <CheckCircle className="w-6 h-6 text-teal-600 flex-shrink-0 mt-0.5" />
              <p className="text-gray-700 font-medium">
                {t.cta2}
              </p>
            </div>
          </div>

          {/* Right Visual */}
          <div className="scroll-animate opacity-0 translate-y-8 relative">
            <div className="relative w-full h-[500px] flex items-center justify-center">
              {/* Abstract illustration inspired by watercolor style */}
              <svg viewBox="0 0 500 500" className="w-full h-full">
                {/* Background circles */}
                <circle cx="250" cy="250" r="200" fill="url(#grad1)" opacity="0.3" />
                <circle cx="280" cy="220" r="150" fill="url(#grad2)" opacity="0.4" />
                <circle cx="220" cy="280" r="120" fill="url(#grad3)" opacity="0.5" />
                
                {/* Abstract shapes representing recruiting/connection */}
                <path d="M150 250 Q200 200 250 250 T350 250" stroke="#0d9488" strokeWidth="3" fill="none" opacity="0.6" />
                <path d="M200 300 Q250 280 300 300" stroke="#14b8a6" strokeWidth="2" fill="none" opacity="0.5" />
                
                {/* Dots representing candidates/connections */}
                <circle cx="150" cy="250" r="8" fill="#0d9488" />
                <circle cx="250" cy="250" r="12" fill="#14b8a6" />
                <circle cx="350" cy="250" r="8" fill="#0d9488" />
                <circle cx="200" cy="300" r="6" fill="#5eead4" />
                <circle cx="300" cy="300" r="6" fill="#5eead4" />
                
                {/* Gradient definitions */}
                <defs>
                  <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" style={{stopColor: '#5eead4', stopOpacity: 1}} />
                    <stop offset="100%" style={{stopColor: '#14b8a6', stopOpacity: 1}} />
                  </linearGradient>
                  <linearGradient id="grad2" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" style={{stopColor: '#99f6e4', stopOpacity: 1}} />
                    <stop offset="100%" style={{stopColor: '#5eead4', stopOpacity: 1}} />
                  </linearGradient>
                  <linearGradient id="grad3" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" style={{stopColor: '#14b8a6', stopOpacity: 1}} />
                    <stop offset="100%" style={{stopColor: '#0d9488', stopOpacity: 1}} />
                  </linearGradient>
                </defs>
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="flex flex-col items-center space-y-2">
          <div className="w-6 h-10 border-2 border-teal-600 rounded-full flex items-start justify-center p-2">
            <div className="w-1.5 h-3 bg-teal-600 rounded-full animate-pulse"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
