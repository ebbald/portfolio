import React from 'react';
import { Briefcase, Calendar, MapPin, Award } from 'lucide-react';

const Experience = () => {
  const experiences = [
    {
      title: 'Pasante en Análisis de Datos e Inteligencia Artificial',
      company: 'Artech - Fundación Pescar',
      date: '2025',
      location: 'Buenos Aires, Argentina',
      description: 'Desarrollo de habilidades en análisis de datos e inteligencia artificial, aplicando metodologías modernas para la extracción de insights y la toma de decisiones basada en datos.',
      skills: ['Python', 'Análisis de Datos', 'Machine Learning', 'SQL'],
      type: 'Pasantía'
    }
  ];

  return (
    <section id="experiencia" className="py-20 bg-gradient-to-br from-purple-50 to-cyan-50 dark:from-purple-900/20 dark:to-cyan-900/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            Mi <span className="text-cyan-600 dark:text-purple-400">Experiencia</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Mi trayectoria profesional y las experiencias que han moldeado mi carrera
          </p>
        </div>

        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-8 md:left-1/2 transform md:-translate-x-px h-full w-0.5 bg-gradient-to-b from-cyan-600 to-purple-600"></div>

          {/* Experience Items */}
          <div className="space-y-12">
            {experiences.map((experience, index) => (
              <div key={index} className="relative">
                {/* Timeline Dot */}
                <div className="absolute left-6 md:left-1/2 transform md:-translate-x-1/2 w-4 h-4 bg-gradient-to-r from-cyan-600 to-purple-600 rounded-full border-4 border-white dark:border-gray-900 shadow-lg"></div>

                {/* Content Card */}
                <div className={`ml-16 md:ml-0 md:w-1/2 ${index % 2 === 0 ? 'md:pr-8' : 'md:ml-auto md:pl-8'}`}>
                  <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 border border-gray-100 dark:border-gray-700">
                    {/* Experience Type Badge */}
                    <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-cyan-50 to-purple-50 dark:from-cyan-900/30 dark:to-purple-900/30 rounded-full px-3 py-1 mb-4">
                      <Award className="h-4 w-4 text-cyan-600 dark:text-purple-400" />
                      <span className="text-sm font-medium text-cyan-700 dark:text-cyan-300">{experience.type}</span>
                    </div>

                    {/* Job Title */}
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                      {experience.title}
                    </h3>

                    {/* Company */}
                    <div className="flex items-center space-x-2 mb-2">
                      <Briefcase className="h-4 w-4 text-cyan-600 dark:text-purple-400" />
                      <span className="text-cyan-600 dark:text-purple-400 font-medium">{experience.company}</span>
                    </div>

                    {/* Date and Location */}
                    <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-4 mb-4 text-sm text-gray-500 dark:text-gray-400">
                      <div className="flex items-center space-x-2">
                        <Calendar className="h-4 w-4" />
                        <span>{experience.date}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <MapPin className="h-4 w-4" />
                        <span>{experience.location}</span>
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-gray-600 dark:text-gray-300 mb-4 leading-relaxed">
                      {experience.description}
                    </p>

                    {/* Skills */}
                    <div className="flex flex-wrap gap-2">
                      {experience.skills.map((skill, skillIndex) => (
                        <span
                          key={skillIndex}
                          className="px-3 py-1 bg-gradient-to-r from-cyan-50 to-purple-50 dark:from-cyan-900/30 dark:to-purple-900/30 text-cyan-700 dark:text-cyan-300 rounded-full text-sm border border-cyan-200 dark:border-cyan-700"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg border border-gray-100 dark:border-gray-700">
            <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              ¿Buscás talento joven y motivado?
            </h3>
            <p className="text-gray-600 dark:text-gray-300 mb-6">
              Estoy siempre abierta a nuevas oportunidades y desafíos profesionales.
            </p>
            <a
              href="#contacto"
              className="inline-flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-cyan-600 to-purple-600 text-white rounded-lg hover:shadow-lg transition-all duration-300 hover:scale-105"
            >
              <Briefcase className="h-5 w-5" />
              <span>Hablemos</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;