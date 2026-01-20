import React from 'react';
import { ClipboardCheck, UserCheck, FileCheck } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { content } from '../data/content';

const Selection = () => {
  const { language } = useLanguage();
  const t = content[language].selection;

  const icons = [ClipboardCheck, UserCheck, FileCheck];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="scroll-animate opacity-0 translate-y-8 text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            {t.title}
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {t.steps.map((step, index) => {
            const Icon = icons[index];
            return (
              <div
                key={index}
                className="scroll-animate opacity-0 translate-y-8 bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 relative overflow-hidden group"
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-teal-50 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-500"></div>
                <div className="relative z-10">
                  <div className="flex items-center justify-center w-16 h-16 bg-teal-100 rounded-xl mb-6">
                    <Icon className="w-8 h-8 text-teal-600" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">{step.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{step.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Selection;
