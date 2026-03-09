import React from 'react'

export const ProductCard = () => {
  return (
    <>
    <div className='flex items-center justify-center min-h screen bg-gray-100'>

        <div className='bg-white rounded-xl shadow-lg p-6 w-80 text-center'>

            <img className='rounded-lg mb-4' src="/Nuerasphere.png" alt="Product1" />

            <h1 className='text-xl font-bold mb-2'>NueraSphere</h1>

            <p className='text-blue-500 mb-4'>$899.99</p>

            <button className='bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600'>
                Buy Now
            </button>
        </div>
    </div>
    </>
  );
};
