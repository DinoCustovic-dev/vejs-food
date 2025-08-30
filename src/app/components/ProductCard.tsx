'use client';

import Image from 'next/image';
import React from 'react';

import { featureFlags } from '@/constant/config';

import { Product } from '@/types/types';

interface ProductCardProps {
  image: string;
  title: string;
  description: string;
  price: number;
  addons?: string[];
}

const ProductCard: React.FC<ProductCardProps> = ({
  image,
  title,
  description,
  price,
  addons = ['Ketchup', 'Salat'],
}) => {
  const handleAddToCart = () => {
    if (!featureFlags.cart) return;

    const _product: Product = {
      id: crypto.randomUUID(),
      title,
      description,
      image,
      price,
      addons,
    };

    if (featureFlags.cart) {
      // TODO: Implement actual cart functionality when enabled
    }
  };

  return (
    <div className='group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden border border-orange-100'>
      {/* Image Container */}
      <div className='relative h-64 overflow-hidden'>
        <Image
          src={image}
          alt={title}
          fill
          className='object-cover group-hover:scale-110 transition-transform duration-300'
          sizes='(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw'
        />
        {/* Price Badge */}
        <div className='absolute top-4 right-4 bg-orange-500 text-white px-3 py-1 rounded-full font-bold text-lg shadow-lg'>
          {price.toFixed(2)} KM
        </div>
        {/* Add to Cart Button Overlay */}
        {featureFlags.cart && (
          <div className='absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all duration-300 flex items-center justify-center'>
            <button
              onClick={handleAddToCart}
              className='bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 px-6 rounded-full transform translate-y-full group-hover:translate-y-0 transition-all duration-300 shadow-lg'
            >
              Dodaj u Korpu
            </button>
          </div>
        )}
      </div>

      {/* Content */}
      <div className='p-6'>
        <h3 className='text-xl font-bold text-orange-900 mb-3 group-hover:text-orange-600 transition-colors duration-300'>
          {title}
        </h3>
        <p className='text-gray-600 mb-4 leading-relaxed'>{description}</p>

        {/* Addons */}
        {addons && addons.length > 0 && (
          <div className='mb-4'>
            <p className='text-sm font-medium text-orange-700 mb-2'>
              Dostupni prilozi:
            </p>
            <div className='flex flex-wrap gap-2'>
              {addons.map((addon, index) => (
                <span
                  key={index}
                  className='px-2 py-1 bg-orange-100 text-orange-700 text-xs rounded-full border border-orange-200'
                >
                  {addon}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Bottom Section */}
        <div className='flex items-center justify-between pt-4 border-t border-orange-100'>
          <div className='text-2xl font-bold text-orange-600'>
            {price.toFixed(2)} KM
          </div>
          {featureFlags.cart && (
            <button
              onClick={handleAddToCart}
              className='bg-orange-500 hover:bg-orange-600 text-white font-bold py-2 px-4 rounded-lg transition-colors duration-300 shadow-md hover:shadow-lg'
            >
              Dodaj
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
