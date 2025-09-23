'use client';

import React, { useState } from 'react';

const HeroSection = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <div
      className='relative h-screen bg-cover bg-center bg-no-repeat'
      style={{
        backgroundImage: 'url(/images/vejs-slianpr4.jpeg)',
      }}
    >
      {/* Overlay */}
      <div className='absolute inset-0 bg-black bg-opacity-50'></div>

      {/* Content */}
      <div className='relative z-10 flex flex-col h-full bg-gradient-to-b from-transparent to-black bg-opacity-30'>
        {/* Navigation */}
        <nav className='relative flex justify-between items-center px-6 py-4 bg-gradient-to-r from-stone-800/90 to-stone-600/90 text-white shadow-lg backdrop-blur-sm'>
          <div className='text-2xl font-bold tracking-wider'>Vejs</div>
          <ul className='hidden md:flex space-x-8 items-center'>
            <li>
              <a
                href='#home'
                className='hover:text-orange-400 transition-colors duration-300'
              >
                Početna
              </a>
            </li>
            <li>
              <a
                href='#menu'
                className='hover:text-orange-400 transition-colors duration-300'
              >
                Proizvodi
              </a>
            </li>
            <li>
              <a
                href='#gallery'
                className='hover:text-orange-400 transition-colors duration-300'
              >
                Galerija
              </a>
            </li>
            <li>
              <a
                href='#contact'
                className='hover:text-orange-400 transition-colors duration-300'
              >
                Kontakt
              </a>
            </li>
            <li>
              <button
                onClick={() => scrollToSection('menu')}
                className='bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg transition-colors duration-300 font-medium'
              >
                Jelovnik
              </button>
            </li>
          </ul>
          <div className='flex items-center md:hidden space-x-4'>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className='hover:text-orange-400 transition-colors duration-300'
            >
              <svg
                stroke='currentColor'
                fill='currentColor'
                strokeWidth='0'
                viewBox='0 0 448 512'
                className='text-2xl'
                height='1em'
                width='1em'
                xmlns='http://www.w3.org/2000/svg'
              >
                <path d='M16 132h416c8.837 0 16-7.163 16-16V76c0-8.837-7.163-16-16-16H16C7.163 60 0 67.163 0 76v40c0 8.837 7.163 16 16 16zm0 160h416c8.837 0 16-7.163 16-16v-40c0-8.837-7.163-16-16-16H16c-8.837 0-16 7.163-16 16v40c0 8.837 7.163 16 16 16zm0 160h416c8.837 0 16-7.163 16-16v-40c0-8.837-7.163-16-16-16H16c-8.837 0-16 7.163-16 16v40c0 8.837 7.163 16 16 16z'></path>
              </svg>
            </button>
          </div>

          {/* Mobile Menu Dropdown - positioned below navigation */}
          {isMobileMenuOpen && (
            <div className='absolute top-full left-0 right-0 bg-stone-800/95 text-white shadow-lg backdrop-blur-sm z-50 border-t border-stone-600'>
              <ul className='py-2'>
                <li className='px-6 py-3 hover:bg-stone-700/50 transition-colors duration-300 border-b border-stone-700/50'>
                  <a
                    href='#home'
                    className='block hover:text-orange-400 transition-colors duration-300'
                  >
                    Početna
                  </a>
                </li>
                <li className='px-6 py-3 hover:bg-stone-700/50 transition-colors duration-300 border-b border-stone-700/50'>
                  <a
                    href='#menu'
                    className='block hover:text-orange-400 transition-colors duration-300'
                  >
                    Proizvodi
                  </a>
                </li>
                <li className='px-6 py-3 hover:bg-stone-700/50 transition-colors duration-300 border-b border-stone-700/50'>
                  <a
                    href='#gallery'
                    className='block hover:text-orange-400 transition-colors duration-300'
                  >
                    Galerija
                  </a>
                </li>
                <li className='px-6 py-3 hover:bg-stone-700/50 transition-colors duration-300 border-b border-stone-700/50'>
                  <a
                    href='#contact'
                    className='block hover:text-orange-400 transition-colors duration-300'
                  >
                    Kontakt
                  </a>
                </li>
                <li className='px-6 py-3'>
                  <button
                    onClick={() => scrollToSection('menu')}
                    className='w-full text-left bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg transition-colors duration-300 font-medium'
                  >
                    Jelovnik
                  </button>
                </li>
              </ul>
            </div>
          )}
        </nav>

        {/* Hero Content */}
        <div className='flex-grow flex flex-col justify-center items-center text-center px-4 text-white'>
          <div className='max-w-4xl mx-auto'>
            <h1 className='text-5xl md:text-7xl font-display font-bold mb-6 leading-tight'>
              <span className='text-orange-400'>Vejs</span> Pite
            </h1>
            <h2 className='text-3xl md:text-5xl font-display font-bold mb-4'>
              Od 1983. godine
            </h2>
            <p className='text-xl md:text-2xl mb-8 text-gray-200 leading-relaxed font-primary'>
              Pite, roštilj i doneri na jednom mjestu.
              <br className='hidden md:block' />
              Autentični ukusi Bosne i Hercegovine.
            </p>

            {/* Call to Action Buttons */}
            <div className='flex flex-col sm:flex-row gap-4 justify-center items-center'>
              <button
                onClick={() => scrollToSection('menu')}
                className='bg-orange-500 hover:bg-orange-600 text-white font-primary font-bold py-4 px-8 rounded-full text-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl'
              >
                Pogledajte Jelovnik
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className='bg-transparent hover:bg-white hover:text-black text-white font-primary font-bold py-4 px-8 rounded-full text-lg border-2 border-white transition-all duration-300 transform hover:scale-105'
              >
                Kontaktirajte Nas
              </button>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className='absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce'>
          <div className='w-6 h-10 border-2 border-white rounded-full flex justify-center'>
            <div className='w-1 h-3 bg-white rounded-full mt-2 animate-pulse'></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
