import React from 'react';
import { Briefcase, Globe, MessageSquare, UserCheck, TrendingUp } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { content } from '../data/content';

const Team = () => {
  const { language } = useLanguage();
  const t = content[language].team;

  const icons = [Briefcase, Globe, MessageSquare, UserCheck, TrendingUp];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="scroll-animate opacity-0 translate-y-8 text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            {t.title}
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6">
          {t.roles.map((role, index) => {
            const Icon = icons[index];
            return (
              <div
                key={index}
                className="scroll-animate opacity-0 translate-y-8 bg-white p-6 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 text-center group"
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="flex items-center justify-center w-16 h-16 bg-teal-100 rounded-xl mx-auto mb-4 group-hover:bg-teal-600 transition-colors duration-300">
                  <Icon className="w-8 h-8 text-teal-600 group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="text-base font-bold text-gray-900">{role}</h3>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Team;
