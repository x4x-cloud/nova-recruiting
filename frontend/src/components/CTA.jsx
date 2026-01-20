import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Button } from './ui/button';
import { useLanguage } from '../context/LanguageContext';
import { content } from '../data/content';

const CTA = () => {
  const { language } = useLanguage();
  const t = content[language].cta;

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="py-20 bg-gradient-to-br from-teal-600 to-teal-700 text-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full -mr-48 -mt-48"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/5 rounded-full -ml-48 -mb-48"></div>
      </div>

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="scroll-animate opacity-0 translate-y-8">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-8">
            {t.title}
          </h2>
          <Button
            onClick={scrollToContact}
            size="lg"
            className="bg-white text-teal-600 hover:bg-gray-100 px-10 py-6 text-lg transition-all hover:scale-105 hover:shadow-2xl"
          >
            {t.button}
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default CTA;
