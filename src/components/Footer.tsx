import React from 'react';
import { Code, Heart, Coffee, Github, Linkedin, Mail } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: Github, link: '#', label: 'GitHub' },
    { icon: Linkedin, link: '#', label: 'LinkedIn' },
    { icon: Mail, link: '#', label: 'Email' }
  ];

  const quickLinks = [
    { name: 'Inicio', href: '#inicio' },
    { name: 'Sobre Mí', href: '#sobre-mi' },
    { name: 'Habilidades', href: '#habilidades' },
    { name: 'Proyectos', href: '#proyectos' },
    { name: 'Contacto', href: '#contacto' }
  ];

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId.replace('#', ''));
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-gray-900 dark:bg-black text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand Section */}
          <div>
            <div className="flex items-center space-x-2 mb-6">
              <Code className="h-8 w-8 text-cyan-400" />
              <span className="text-2xl font-bold">Eliana Baldonado</span>
            </div>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Lic. en Sistemas
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => {
                const Icon = social.icon;
                return (
                  <a
                    key={index}
                    href={social.link}
                    aria-label={social.label}
                    className="w-10 h-10 bg-gray-800 dark:bg-gray-700 rounded-lg flex items-center justify-center hover:bg-gradient-to-r hover:from-cyan-600 hover:to-purple-600 transition-all duration-200 hover:scale-110"
                  >
                    <Icon className="h-5 w-5" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Enlaces Rápidos</h3>
            <nav className="space-y-3">
              {quickLinks.map((link, index) => (
                <button
                  key={index}
                  onClick={() => scrollToSection(link.href)}
                  className="block text-gray-400 hover:text-cyan-400 transition-colors duration-200"
                >
                  {link.name}
                </button>
              ))}
            </nav>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Información de Contacto</h3>
            <div className="space-y-3 text-gray-400">
              <p>📧 elibaldo.op@gmail.com</p>
              <p>📱 (011) 15 6528 3074</p>
              <p>📍 Buenos Aires, Argentina</p>
              <p className="pt-4">
                <span className="text-green-400">●</span> Disponible para proyectos freelance
              </p>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-800 dark:border-gray-700 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            {/* Copyright */}
            <div className="flex items-center space-x-2 text-gray-400 mb-4 md:mb-0">
              <span>© {currentYear} Eliana Baldonado.</span>
              <span>Hecho con</span>
              <Heart className="h-4 w-4 text-red-500 animate-pulse" />
              <span>y mucho</span>
              <Coffee className="h-4 w-4 text-yellow-600" />
            </div>

            {/* Tech Stack */}
            <div className="flex items-center space-x-2 text-sm text-gray-500">
              <span>Construido con</span>
              <span className="px-2 py-1 bg-gray-800 dark:bg-gray-700 rounded text-cyan-400">React</span>
              <span className="px-2 py-1 bg-gray-800 dark:bg-gray-700 rounded text-purple-400">TypeScript</span>
              <span className="px-2 py-1 bg-gray-800 dark:bg-gray-700 rounded text-cyan-400">Tailwind</span>
            </div>
          </div>
        </div>

        {/* Back to Top Button */}
        <div className="text-center mt-8">
          <button
            onClick={() => scrollToSection('inicio')}
            className="inline-flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-cyan-600 to-purple-600 rounded-full hover:shadow-lg transition-all duration-300 hover:scale-105"
          >
            <span>Volver al inicio</span>
            <Code className="h-4 w-4" />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;