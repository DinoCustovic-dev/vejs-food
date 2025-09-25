'use client';

import Image from 'next/image';
import React from 'react';

const Gallery = () => {
  const galleryImages = [
    {
      src: '/images/Cevapi-5-kom:Pileci-fileti.jpg',
      alt: 'Ćevapi i Pileći Fileti',
      title: 'Ćevapi i Pileći Fileti',
    },
    {
      src: '/images/Cevapi-5-kom:Pileci-fileti.jpg',
      alt: 'Ćevapi i Pileći Fileti',
      title: 'Ćevapi i Pileći Fileti',
    },
    {
      src: '/images/Cevapi-5-kom:Pileci-fileti.jpg',
      alt: 'Ćevapi i Pileći Fileti',
      title: 'Ćevapi i Pileći Fileti',
    },
    {
      src: '/images/Cevapi-5-kom:Pileci-fileti.jpg',
      alt: 'Ćevapi i Pileći Fileti',
      title: 'Ćevapi i Pileći Fileti',
    },
    {
      src: '/images/Cevapi-5-kom:Pileci-fileti.jpg',
      alt: 'Ćevapi i Pileći Fileti',
      title: 'Ćevapi i Pileći Fileti',
    },
    {
      src: '/images/Cevapi-5-kom:Pileci-fileti.jpg',
      alt: 'Ćevapi i Pileći Fileti',
      title: 'Ćevapi i Pileći Fileti',
    },
    {
      src: '/images/Cevapi-5-kom:Pileci-fileti.jpg',
      alt: 'Ćevapi i Pileći Fileti',
      title: 'Ćevapi i Pileći Fileti',
    },
    {
      src: '/images/Cevapi-5-kom:Pileci-fileti.jpg',
      alt: 'Ćevapi i Pileći Fileti',
      title: 'Ćevapi i Pileći Fileti',
    },
    {
      src: '/images/Cevapi-5-kom:Pileci-fileti.jpg',
      alt: 'Ćevapi i Pileći Fileti',
      title: 'Ćevapi i Pileći Fileti',
    },
    {
      src: '/images/Cevapi-5-kom:Pileci-fileti.jpg',
      alt: 'Ćevapi i Pileći Fileti',
      title: 'Ćevapi i Pileći Fileti',
    },
    {
      src: '/images/Cevapi-5-kom:Pileci-fileti.jpg',
      alt: 'Ćevapi i Pileći Fileti',
      title: 'Ćevapi i Pileći Fileti',
    },
    {
      src: '/images/Cevapi-5-kom:Pileci-fileti.jpg',
      alt: 'Ćevapi i Pileći Fileti',
      title: 'Ćevapi i Pileći Fileti',
    },
  ];

  return (
    <section
      id='gallery'
      className='py-16 bg-gradient-to-br from-orange-900 via-red-800 to-red-900'
    >
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='text-center mb-16'>
          <h2 className='text-4xl md:text-5xl font-display font-bold text-white mb-4'>
            Galerija
          </h2>
          <p className='text-xl text-orange-100 max-w-3xl mx-auto font-primary'>
            Pogledajte naše prostorije i atmosferu restorana
          </p>
        </div>

        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6'>
          {galleryImages.map((image, index) => (
            <div
              key={index}
              className='group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2'
            >
              <div className='relative h-64 overflow-hidden'>
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  className='object-cover group-hover:scale-110 transition-transform duration-500'
                  sizes='(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw'
                />
                {/* Overlay with title */}
                <div className='absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-all duration-300 flex items-end'>
                  <div className='w-full p-4 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300'>
                    <h3 className='text-white font-bold text-lg text-center'>
                      {image.title}
                    </h3>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className='text-center mt-16'>
          <p className='text-orange-100 text-lg mb-6'>
            Želite li da probate naša jela?
          </p>
          <a
            href='#contact'
            onClick={() => {
              const element = document.getElementById('contact');
              if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
              }
            }}
            className='bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 px-8 rounded-full text-lg transition-colors duration-300 shadow-lg hover:shadow-xl inline-block'
          >
            Kontaktirajte nas
          </a>
        </div>
      </div>
    </section>
  );
};

export default Gallery;
