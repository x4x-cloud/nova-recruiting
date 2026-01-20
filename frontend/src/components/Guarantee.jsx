import React from 'react';
import { Shield } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { content } from '../data/content';

const Guarantee = () => {
  const { language } = useLanguage();
  const t = content[language].guarantee;

  return (
    <section className="py-20 bg-gradient-to-br from-teal-50 to-blue-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="scroll-animate opacity-0 translate-y-8 bg-white p-12 rounded-3xl shadow-xl border border-teal-100">
          <div className="flex flex-col items-center text-center">
            <div className="w-20 h-20 bg-teal-600 rounded-full flex items-center justify-center mb-6">
              <Shield className="w-10 h-10 text-white" />
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
              {t.title}
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed max-w-2xl">
              {t.description}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Guarantee;
