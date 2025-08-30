import React from 'react';

const Footer = () => {
  return (
    <footer className='bg-gradient-to-r from-orange-800 to-red-800 text-white p-8 mt-8'>
      <div className='flex flex-col md:flex-row justify-between items-center'>
        <div className='text-center md:text-left mb-4 md:mb-0'>
          <p className='font-bold text-xl mb-2'>Vejs © 2025</p>
          <p className='text-orange-100'>Najbolja hrana od 1983</p>
        </div>
        <div className='flex space-x-4 mb-4 md:mb-0'>
          <a
            href='#'
            className='hover:text-orange-300 transition-colors duration-300'
          >
            Facebook
          </a>
          <a
            href='#'
            className='hover:text-orange-300 transition-colors duration-300'
          >
            Instagram
          </a>
          <a
            href='#'
            className='hover:text-orange-300 transition-colors duration-300'
          >
            Twitter
          </a>
        </div>
      </div>
      <div className='text-center mt-6 pt-6 border-t border-orange-600'>
        <p className='text-orange-200 text-sm'>
          OVDJE INEGRISAT GOOGLE LOKACIJU POSLA
        </p>
      </div>
    </footer>
  );
};

export default Footer;
