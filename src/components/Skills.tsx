import React from 'react';
import { Code, Database, Globe, Settings, Smartphone, Layers } from 'lucide-react';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Lenguajes',
      icon: Code,
      skills: ['Python', 'C']
    },
    {
      title: 'Bases de Datos',
      icon: Database,
      skills: ['SQL']
    },
    {
      title: 'Herramientas',
      icon: Settings,
      skills: ['VS Code', 'Git']
    },
  ];

  const otherSkills = [
    'Metodologías Ágiles',
    'Arquitectura de computadoras',
    'Análisis de Algoritmos',
  ];

  return (
    <section id="habilidades" className="py-20 bg-gradient-to-br from-gray-50 to-purple-50 dark:from-gray-900 dark:to-purple-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            Mis <span className="text-cyan-600 dark:text-purple-400">Habilidades</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Tecnologías y herramientas que domino para crear soluciones digitales innovadoras
          </p>
        </div>

        {/* Technical Skills */}
        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-8 mb-16">
          {skillCategories.map((category, index) => {
            const Icon = category.icon;
            return (
              <div
                key={index}
                className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 border border-gray-100 dark:border-gray-700"
              >
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 bg-gradient-to-r from-cyan-600 to-purple-600 rounded-lg flex items-center justify-center mr-4">
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white">{category.title}</h3>
                </div>
                
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, skillIndex) => (
                    <span
                      key={skillIndex}
                      className="px-3 py-1 bg-gradient-to-r from-cyan-50 to-purple-50 dark:from-cyan-900/30 dark:to-purple-900/30 text-cyan-700 dark:text-cyan-300 rounded-full text-sm border border-cyan-200 dark:border-cyan-700"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Other Skills */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg">
          <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6 text-center">
            Otras Competencias
          </h3>
          <div className="flex flex-wrap justify-center gap-3">
            {otherSkills.map((skill, index) => (
              <span
                key={index}
                className="px-4 py-2 bg-gradient-to-r from-cyan-50 to-purple-50 dark:from-cyan-900/30 dark:to-purple-900/30 text-gray-700 dark:text-gray-300 rounded-full border border-cyan-200 dark:border-cyan-700 hover:shadow-md hover:scale-105 transition-all duration-200"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;