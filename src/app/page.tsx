'use client';

import * as React from 'react';
import '@/lib/env';

import ContactForm from '@/app/components/ContactForm';
import Footer from '@/app/components/Footer';
import Gallery from '@/app/components/Gallery';
import HeroSection from '@/app/components/HeroSection';
import ProductCard from '@/app/components/ProductCard';
import { featureFlags } from '@/constant/config';
import { CartProvider } from '@/context/CartContext';

/**
 * SVGR Support
 * Caveat: No React Props Type.
 *
 * You can override the next-env if the type is important to you
 * @see https://stackoverflow.com/questions/68103844/how-to-override-next-js-svg-module-declaration
 */

export default function HomePage() {
  const content = (
    <>
      <HeroSection />

      {/* Modern Menu Section - Updated colors to match food images */}
      <section
        id='menu'
        className='py-16 bg-gradient-to-br from-orange-50 via-orange-100 to-orange-200'
      >
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='text-center mb-16'>
            <h2 className='text-4xl md:text-5xl font-display font-bold text-orange-900 mb-4'>
              Naš Jelovnik
            </h2>
            <p className='text-xl text-orange-700 max-w-3xl mx-auto font-primary'>
              Otkrijte autentične ukuse Bosne i Hercegovine. Svako jelo je
              pripremljeno sa ljubavlju i tradicijom.
            </p>
          </div>

          {/* Menu Categories */}
          <div className='space-y-20'>
            {/* Jela sa Roštilja */}
            <div className='menu-category'>
              <div className='text-center mb-12'>
                <h3 className='text-3xl font-display font-bold text-orange-800 mb-2'>
                  Jela sa Roštilja
                </h3>
                <div className='w-24 h-1 bg-orange-500 mx-auto rounded-full shadow-lg'></div>
              </div>
              <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'>
                <ProductCard
                  image='/images/Cevapi-5-kom:Pileci-fileti.jpg'
                  title='Ćevapi sa Roštilja'
                  description='Autentični ćevapi sa roštilja, pripremljeni po tradicionalnoj recepturi. Serviraju se sa lukom i domaćim lepinjama.'
                  price={12.5}
                  addons={['Luk', 'Lepinja', 'Kajmak', 'Ajvar']}
                />
                <ProductCard
                  image='/images/Cevapi-5-kom:Pileci-fileti.jpg'
                  title='Pileći Fileti'
                  description='Sveži pileći fileti marinirani u posebnim začinima i pečeni na roštilju. Idealno za ljubitelje lake hrane.'
                  price={14.0}
                  addons={['Pomfrit', 'Salata', 'Sos po izboru']}
                />
                <ProductCard
                  image='/images/Cevapi-5-kom:Pileci-fileti.jpg'
                  title='Pljeskavica'
                  description='Velika pljeskavica od junetine sa roštilja, servirana sa svežim povrćem i domaćim lepinjama.'
                  price={15.5}
                  addons={['Luk', 'Salata', 'Kajmak', 'Ajvar']}
                />
              </div>
            </div>

            {/* Pite */}
            <div className='menu-category'>
              <div className='text-center mb-12'>
                <h3 className='text-3xl font-display font-bold text-amber-800 mb-2'>
                  Tradicionalne Pite
                </h3>
                <div className='w-24 h-1 bg-amber-500 mx-auto rounded-full shadow-lg'></div>
              </div>
              <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'>
                <ProductCard
                  image='/images/Cevapi-5-kom:Pileci-fileti.jpg'
                  title='Burek sa Mesom'
                  description='Tradicionalni burek sa svežim mesom, pripremljen po staroj recepturi. Kora je tanka i hrskava, a meso sočno.'
                  price={18.0}
                  addons={['Jogurt', 'Kajmak']}
                />
                <ProductCard
                  image='/images/Cevapi-5-kom:Pileci-fileti.jpg'
                  title='Sirnica'
                  description='Klasik bosanske kuhinje - pita sa sirom. Savršeno balansirana između slatkog i slanog ukusa.'
                  price={16.0}
                  addons={['Jogurt', 'Kajmak']}
                />
                <ProductCard
                  image='/images/Cevapi-5-kom:Pileci-fileti.jpg'
                  title='Zeljanica'
                  description='Pita sa zeljem, pripremljena sa domaćim zeljem i začinima. Idealna za vegetarijance i ljubitelje prirodnih ukusa.'
                  price={16.0}
                  addons={['Jogurt', 'Kajmak']}
                />
              </div>
            </div>

            {/* Doneri */}
            <div className='menu-category'>
              <div className='text-center mb-12'>
                <h3 className='text-3xl font-display font-bold text-red-800 mb-2'>
                  Doneri
                </h3>
                <div className='w-24 h-1 bg-red-500 mx-auto rounded-full shadow-lg'></div>
              </div>
              <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'>
                <ProductCard
                  image='/images/Cevapi-5-kom:Pileci-fileti.jpg'
                  title='Doner sa Piletinom'
                  description='Sveži doner sa pilećim mesom, povrćem i posebnim sosom. Servira se u lepinji ili kao obrok.'
                  price={13.5}
                  addons={['Pomfrit', 'Salata', 'Sos po izboru']}
                />
                <ProductCard
                  image='/images/Cevapi-5-kom:Pileci-fileti.jpg'
                  title='Doner sa Junetinom'
                  description='Tradicionalni doner sa junetinom, mariniran u posebnim začinima. Savršen za brzu hranu sa ukusom.'
                  price={14.5}
                  addons={['Pomfrit', 'Salata', 'Sos po izboru']}
                />
                <ProductCard
                  image='/images/Cevapi-5-kom:Pileci-fileti.jpg'
                  title='Doner Mix'
                  description='Kombinacija piletine i junetine u jednom doneru. Idealno za one koji žele da probaju oba ukusa.'
                  price={15.0}
                  addons={['Pomfrit', 'Salata', 'Sos po izboru']}
                />
              </div>
            </div>

            {/* Dodatni Prilozi */}
            <div className='menu-category'>
              <div className='text-center mb-12'>
                <h3 className='text-3xl font-display font-bold text-green-800 mb-2'>
                  Dodatni Prilozi
                </h3>
                <div className='w-24 h-1 bg-green-500 mx-auto rounded-full shadow-lg'></div>
              </div>
              <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'>
                <ProductCard
                  image='/images/Cevapi-5-kom:Pileci-fileti.jpg'
                  title='Pomfrit'
                  description='Hrskavi pomfrit pripremljen od svežeg krompira. Servira se sa solju i začinima.'
                  price={4.5}
                  addons={['Kecap', 'Majoneza', 'Senf']}
                />
                <ProductCard
                  image='/images/Cevapi-5-kom:Pileci-fileti.jpg'
                  title='Domaća Salata'
                  description='Sveža salata od domaćeg povrća sa posebnim prelivom. Idealna kao prilog ili samostalno jelo.'
                  price={3.5}
                  addons={['Maslinovo ulje', 'Limun', 'Začini']}
                />
                <ProductCard
                  image='/images/Cevapi-5-kom:Pileci-fileti.jpg'
                  title='Kajmak'
                  description='Domaći kajmak pripremljen po tradicionalnoj recepturi. Savršen prilog za pite i roštilj.'
                  price={2.5}
                  addons={['Svež', 'Tradicionalan']}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <Gallery />
      <ContactForm />
      <Footer />
    </>
  );

  return featureFlags.cart ? <CartProvider>{content}</CartProvider> : content;
}
