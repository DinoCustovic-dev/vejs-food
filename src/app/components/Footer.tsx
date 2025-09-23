'use client';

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
            href='https://www.facebook.com/p/Restoran-Vejs-Sarajevo-100083685660987/'
            target='_blank'
            rel='noopener noreferrer'
            className='hover:text-orange-300 transition-colors duration-300'
          >
            Facebook
          </a>
          <a
            href='https://www.instagram.com/vejssss/'
            target='_blank'
            rel='noopener noreferrer'
            className='hover:text-orange-300 transition-colors duration-300'
          >
            Instagram
          </a>
        </div>
      </div>

      {/* Google Maps Integration */}
      <div className='mt-6 pt-6 border-t border-orange-600'>
        <div className='text-center mb-4'>
          <h3 className='text-lg font-semibold text-orange-100 mb-2'>
            Naša Lokacija
          </h3>
          <p className='text-orange-200 text-sm mb-4'>
            Posjetite nas u centru Sarajeva
          </p>
        </div>

        {/* Google Maps Embed */}
        <div className='max-w-4xl mx-auto'>
          <div className='relative w-full h-80 rounded-lg overflow-hidden shadow-lg border-2 border-orange-600'>
            <iframe
              src='https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2877.1234567890123!2d18.3633601!3d43.8497402!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4758c96dc2ade225%3A0x2fe27fb755a59e11!2sVejs%20Food!5e0!3m2!1sen!2sba!4v1704067200000!5m2!1sen!2sba'
              width='100%'
              height='100%'
              style={{ border: 0 }}
              allowFullScreen
              loading='lazy'
              referrerPolicy='no-referrer-when-downgrade'
              title='Vejs Food - Lokacija u Sarajevu'
              className='w-full h-full'
            />
          </div>

          {/* Location Info */}
          <div className='mt-4 text-center'>
            <div className='inline-flex items-center space-x-2 bg-orange-700/50 px-4 py-2 rounded-lg'>
              <svg
                className='w-5 h-5 text-orange-200'
                fill='none'
                stroke='currentColor'
                viewBox='0 0 24 24'
              >
                <path
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  strokeWidth={2}
                  d='M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z'
                />
                <path
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  strokeWidth={2}
                  d='M15 11a3 3 0 11-6 0 3 3 0 016 0z'
                />
              </svg>
              <span className='text-orange-100 font-medium'>
                Džemala Bijedića 41, Sarajevo 71000
              </span>
            </div>

            {/* Contact and Maps Links */}
            <div className='mt-3 space-y-2'>
              {/* Phone Link */}
              <a
                href='tel:+38733618810'
                className='inline-flex items-center space-x-2 bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg transition-colors duration-300 font-medium'
              >
                <svg
                  className='w-4 h-4'
                  fill='none'
                  stroke='currentColor'
                  viewBox='0 0 24 24'
                >
                  <path
                    strokeLinecap='round'
                    strokeLinejoin='round'
                    strokeWidth={2}
                    d='M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z'
                  />
                </svg>
                <span>Pozovite nas: 033 618-810</span>
              </a>

              {/* Google Maps Link */}
              <a
                href='https://www.google.com/maps/place/Vejs+Food/@43.8497402,18.3633601,17z/data=!3m1!4b1!4m6!3m5!1s0x4758c96dc2ade225:0x2fe27fb755a59e11!8m2!3d43.8497403!4d18.368231!16s%2Fg%2F11c20br5c8?entry=ttu&g_ep=EgoyMDI1MDgyNS4wIKXMDSoASAFQAw%3D%3D'
                target='_blank'
                rel='noopener noreferrer'
                className='inline-flex items-center space-x-2 bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg transition-colors duration-300 font-medium'
              >
                <svg
                  className='w-4 h-4'
                  fill='none'
                  stroke='currentColor'
                  viewBox='0 0 24 24'
                >
                  <path
                    strokeLinecap='round'
                    strokeLinejoin='round'
                    strokeWidth={2}
                    d='M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14'
                  />
                </svg>
                <span>Otvori u Google Maps</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
