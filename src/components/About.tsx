import React from 'react';
import { Code, Database, Globe, Cpu } from 'lucide-react';

const About = () => {
  const interests = [
    { icon: Database, title: 'Bases de Datos', description: 'SQL y NoSQL' },
    { icon: Cpu, title: 'Algoritmos', description: 'Estructuras de datos' },
  ];

  return (
    <section id="sobre-mi" className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            Sobre <span className="text-cyan-600 dark:text-purple-400">Mí</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-600 to-purple-600 mx-auto rounded-full"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Text Content */}
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              Construyendo el futuro con código
            </h3>
            
            <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
              Soy estudiante de la Licenciatura en Sistemas con una gran pasión por la tecnología 
              y el desarrollo de software. Me encanta resolver problemas complejos mediante 
              soluciones elegantes y eficientes.
            </p>
            
            <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
              Actualmente me encuentro en mi 2do año de carrera, enfocándome en tecnologías 
              web modernas y metodologías ágiles de desarrollo. Siempre estoy buscando 
              nuevos desafíos que me permitan crecer profesionalmente.
            </p>

            <div className="pt-6">
              <h4 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Datos Personales</h4>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <span className="text-gray-500 dark:text-gray-400">Ubicación:</span>
                  <span className="ml-2 text-gray-900 dark:text-white font-medium">CABA</span>
                </div>
                <div>
                  <span className="text-gray-500 dark:text-gray-400">Email:</span>
                  <span className="ml-2 text-gray-900 dark:text-white font-medium">elibaldo.op@gmail.com</span>
                </div>
                <div>
                  <span className="text-gray-500 dark:text-gray-400">Teléfono:</span>
                  <span className="ml-2 text-gray-900 dark:text-white font-medium">(011) 15 6528 3074</span>
                </div>
              </div>
            </div>
          </div>

          {/* Interests Grid */}
          <div className="grid grid-cols-2 gap-6">
            {interests.map((interest, index) => {
              const Icon = interest.icon;
              return (
                <div
                  key={index}
                  className="group p-6 bg-gradient-to-br from-cyan-50 to-purple-50 dark:from-cyan-900/20 dark:to-purple-900/20 rounded-2xl hover:shadow-xl transition-all duration-300 hover:scale-105 border border-cyan-100 dark:border-cyan-800"
                >
                  <div className="w-12 h-12 bg-gradient-to-r from-cyan-600 to-purple-600 rounded-lg flex items-center justify-center mb-4 group-hover:rotate-3 transition-transform duration-300">
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                  <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                    {interest.title}
                  </h4>
                  <p className="text-gray-600 dark:text-gray-300 text-sm">
                    {interest.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;