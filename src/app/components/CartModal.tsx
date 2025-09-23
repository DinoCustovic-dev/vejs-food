'use client';

import React from 'react';

import { useCart } from '@/context/CartContext';

import CartItem from './CartItem';

interface CartModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const CartModal: React.FC<CartModalProps> = ({ isOpen, onClose }) => {
  const { cartItems, isCartEnabled } = useCart();

  if (!isOpen || !isCartEnabled) return null;

  return (
    <div
      className='fixed inset-0 bg-black bg-opacity-60 z-[60] flex justify-center items-center p-4'
      onClick={onClose}
    >
      <div
        className='bg-white rounded-xl shadow-2xl w-full max-w-md max-h-[90vh] overflow-y-auto relative z-[70] border border-gray-100'
        onClick={(e) => e.stopPropagation()}
      >
        {/* Dugme za zatvaranje */}
        <button
          onClick={onClose}
          className='absolute top-4 right-4 text-gray-500 hover:text-orange-600 transition-colors rounded-full p-2 hover:bg-gray-100'
        >
          ✕
        </button>

        <div className='bg-orange-500 text-white p-6 rounded-t-xl'>
          <h2 className='text-2xl font-bold'>Vaša Korpa</h2>
        </div>

        <div className='p-6'>
          {cartItems.length === 0 ? (
            <p className='text-gray-500 text-center py-4'>
              Košarica je prazna.
            </p>
          ) : (
            <ul className='space-y-4'>
              {cartItems.map((item) => (
                <CartItem key={item.id} item={item} />
              ))}
            </ul>
          )}

          {/* Dugme "Kontaktirajte nas" */}
          <div className='mt-6 flex justify-end'>
            <a
              href='#contact'
              onClick={() => {
                const element = document.getElementById('contact');
                if (element) {
                  element.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              className='bg-orange-500 hover:bg-orange-600 text-white py-3 px-6 rounded-full font-semibold transition-colors shadow-md hover:shadow-lg'
            >
              Kontaktirajte nas
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartModal;
