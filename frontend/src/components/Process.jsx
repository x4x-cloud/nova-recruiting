import React from 'react';
import { Calendar, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { content } from '../data/content';

const Process = () => {
  const { language } = useLanguage();
  const t = content[language].process;

  return (
    <section id="process" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="scroll-animate opacity-0 translate-y-8 text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            {t.title}
          </h2>
          <p className="text-xl text-gray-600">{t.subtitle}</p>
        </div>

        <div className="relative">
          {/* Timeline line */}
          <div className="hidden lg:block absolute top-0 left-1/2 transform -translate-x-1/2 w-1 h-full bg-teal-200"></div>

          <div className="space-y-12">
            {t.steps.map((step, index) => (
              <div
                key={index}
                className={`scroll-animate opacity-0 translate-y-8 flex flex-col lg:flex-row items-center gap-8 ${
                  index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                {/* Content */}
                <div className="flex-1 lg:text-right lg:pr-12">
                  <div className={`bg-white p-8 rounded-2xl shadow-lg border border-gray-100 ${index % 2 !== 0 ? 'lg:text-left lg:pr-0 lg:pl-12' : ''}`}>
                    <div className="flex items-center space-x-3 mb-4">
                      <Calendar className="w-6 h-6 text-teal-600" />
                      <span className="text-lg font-bold text-teal-600">{step.day}</span>
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-3">{step.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{step.description}</p>
                  </div>
                </div>

                {/* Timeline dot */}
                <div className="relative flex items-center justify-center w-16 h-16 bg-teal-600 rounded-full shadow-lg z-10 flex-shrink-0">
                  <CheckCircle2 className="w-8 h-8 text-white" />
                </div>

                {/* Spacer for alternating layout */}
                <div className="flex-1 hidden lg:block"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Process;
