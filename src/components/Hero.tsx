import React from 'react';
import { ArrowDown, Github, Linkedin, Mail, Download } from 'lucide-react';

const Hero = () => {
  const scrollToNextSection = () => {
    const element = document.getElementById('sobre-mi');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="inicio" className="min-h-screen flex items-center justify-center bg-gradient-to-br from-cyan-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-purple-900 pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          {/* Profile Image */}
          <div className="relative inline-block mb-8">
            <div className="w-48 h-48 mx-auto rounded-full bg-gradient-to-br from-cyan-400 to-purple-400 p-1 shadow-2xl">
              <div className="w-full h-full rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center text-6xl font-bold text-gray-600 dark:text-gray-300">
                EB
              </div>
            </div>
            <div className="absolute -bottom-2 -right-2 w-16 h-16 bg-cyan-600 dark:bg-purple-600 rounded-full flex items-center justify-center shadow-lg">
              <span className="text-white text-2xl">🚀</span>
            </div>
          </div>

          {/* Main Content */}
          <h1 className="text-5xl md:text-7xl font-bold text-gray-900 dark:text-white mb-6">
            <span className="block">Hola, soy</span>
            <span className="bg-gradient-to-r from-cyan-600 to-purple-600 bg-clip-text text-transparent">
              Eliana Baldonado
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
            Estudiante de Sistemas, con orientación a análisis de datos.
          </p>

          {/* Skills Tags */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {['Python', 'SQL', 'Git'].map((skill) => (
              <span
                key={skill}
                className="px-4 py-2 bg-white dark:bg-gray-800 rounded-full text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-700 shadow-sm hover:shadow-md hover:scale-105 transition-all duration-200"
              >
                {skill}
              </span>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
            <a 
              href="https://drive.google.com/drive/folders/1-wzYQ6i7_UTW63SDQhFbr82cH2SsJUeS?usp=drive_link"
              target="_blank"
              rel="noopener noreferrer"
              className="group px-8 py-4 bg-gradient-to-r from-cyan-600 to-purple-600 text-white rounded-lg hover:shadow-lg transition-all duration-300 hover:scale-105 flex items-center space-x-2"
            >
              <Download className="h-5 w-5 group-hover:animate-bounce" />
              <span>Descargar CV</span>
            </a>
            
            <div className="flex space-x-4">
              <a
                href="https://www.linkedin.com/in/e-baldonado"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 hover:text-cyan-600 dark:hover:text-purple-400 transition-all duration-200 hover:scale-110 shadow-md hover:shadow-lg"
              >
                <Linkedin className="h-6 w-6" />
              </a>
              <a
                href="#"
                className="p-3 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 hover:text-cyan-600 dark:hover:text-purple-400 transition-all duration-200 hover:scale-110 shadow-md hover:shadow-lg"
              >
                <Mail className="h-6 w-6" />
              </a>
            </div>
          </div>

          {/* Scroll Indicator */}
          <button
            onClick={scrollToNextSection}
            className="animate-bounce p-2 text-gray-400 dark:text-gray-500 hover:text-cyan-600 dark:hover:text-purple-400 transition-colors duration-200"
          >
            <ArrowDown className="h-8 w-8" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;