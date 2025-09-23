'use client';

import React, { useState } from 'react';

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    contact: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Form data is ready for submission
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <section
      id='contact'
      className='py-16 bg-gradient-to-br from-orange-50 via-orange-100 to-orange-200'
    >
      <div className='max-w-4xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='text-center mb-12'>
          <h2 className='text-4xl md:text-5xl font-display font-bold text-orange-900 mb-4'>
            Kontaktirajte Nas
          </h2>
          <p className='text-xl text-orange-700 max-w-2xl mx-auto font-primary'>
            Imate pitanja ili želite da se informišete o našim uslugama? Javite
            nam se i odgovorićemo vam u najkraćem roku.
          </p>
        </div>

        <div className='grid grid-cols-1 lg:grid-cols-2 gap-12 items-start'>
          <div className='space-y-8'>
            <div>
              <h3 className='text-2xl font-display font-bold text-orange-800 mb-4'>
                Informacije o Restoranu
              </h3>
              <div className='space-y-4'>
                <div className='flex items-center space-x-3'>
                  <div className='w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center'>
                    <svg
                      className='w-5 h-5 text-white'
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
                  </div>
                  <div>
                    <p className='font-medium text-orange-900'>Adresa</p>
                    <p className='text-orange-700'>
                      Džemala Bijedića 41, Sarajevo 71000
                    </p>
                  </div>
                </div>

                <div className='flex items-center space-x-3'>
                  <div className='w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center'>
                    <svg
                      className='w-5 h-5 text-white'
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
                  </div>
                  <div>
                    <p className='font-medium text-orange-900'>Telefon</p>
                    <a
                      href='tel:+38733618810'
                      className='text-orange-700 hover:text-orange-900 transition-colors duration-300 font-medium'
                    >
                      033 618-810
                    </a>
                  </div>
                </div>

                <div className='flex items-center space-x-3'>
                  <div className='w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center'>
                    <svg
                      className='w-5 h-5 text-white'
                      fill='none'
                      stroke='currentColor'
                      viewBox='0 0 24 24'
                    >
                      <path
                        strokeLinecap='round'
                        strokeLinejoin='round'
                        strokeWidth={2}
                        d='M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z'
                      />
                    </svg>
                  </div>
                  <div>
                    <p className='font-medium text-orange-900'>Email</p>
                    <p className='text-orange-700'>info@vejs.ba</p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h3 className='text-2xl font-display font-bold text-orange-800 mb-4'>
                Radno Vrijeme
              </h3>
              <div className='space-y-2 text-orange-700'>
                <p>
                  <span className='font-medium'>Ponedeljak - Subota:</span>{' '}
                  07:00 - 20:00
                </p>
                <p>
                  <span className='font-medium'>Nedelja:</span> Zatvoreno
                </p>
                <div className='mt-4 p-3 bg-orange-100 rounded-lg border border-orange-200'>
                  <p className='text-orange-800 font-medium text-sm'>
                    📍 Restoran radi samo u objektu (dine-in)
                  </p>
                  <p className='text-orange-700 text-sm mt-1'>
                    Za veće narudžbe, ketering ili informacije kontaktirajte nas
                    telefonom
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className='bg-white rounded-2xl shadow-xl p-8 border border-orange-100'>
            <form onSubmit={handleSubmit} className='space-y-6'>
              <div>
                <label
                  htmlFor='name'
                  className='block text-sm font-medium text-orange-700 mb-2'
                >
                  Ime i Prezime *
                </label>
                <input
                  type='text'
                  id='name'
                  name='name'
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className='w-full px-4 py-3 border border-orange-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-300'
                  placeholder='Unesite vaše ime i prezime'
                />
              </div>

              <div>
                <label
                  htmlFor='contact'
                  className='block text-sm font-medium text-orange-700 mb-2'
                >
                  Kontakt (Telefon ili Email) *
                </label>
                <input
                  type='text'
                  id='contact'
                  name='contact'
                  value={formData.contact}
                  onChange={handleChange}
                  required
                  className='w-full px-4 py-3 border border-orange-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-300'
                  placeholder='Unesite vaš telefon ili email'
                />
              </div>

              <div>
                <label
                  htmlFor='message'
                  className='block text-sm font-medium text-orange-700 mb-2'
                >
                  Poruka *
                </label>
                <textarea
                  id='message'
                  name='message'
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={4}
                  className='w-full px-4 py-3 border border-orange-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-300 resize-none'
                  placeholder='Napišite vašu poruku...'
                />
              </div>

              <button
                type='submit'
                className='w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 px-6 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl'
              >
                Pošaljite Poruku
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
