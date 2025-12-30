import React from 'react';

const ProductCard = ({ product, addToCart }) => {
  return (
    <div className="group bg-white rounded-2xl p-5 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col h-full transform hover:-translate-y-1">
      <div className="relative pt-[100%] mb-4 overflow-hidden rounded-xl bg-gray-50 group-hover:bg-white transition-colors">
        <img
          className="absolute inset-0 w-full h-full object-contain p-4 transition-transform duration-500 group-hover:scale-110 mix-blend-multiply"
          src={product.image}
          alt={product.title}
        />
      </div>

      <div className="flex flex-col flex-grow">
        <h4 className="text-gray-800 font-semibold text-lg leading-tight mb-2 line-clamp-2 min-h-[3rem]" title={product.title}>
          {product.title}
        </h4>

        <div className="mt-auto pt-4 flex items-center justify-between gap-4">
          <p className="text-2xl font-bold text-gray-900">
            ${product.price}
          </p>

          <button
            onClick={() => addToCart(product)}
            className="flex-1 bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white py-2.5 px-4 rounded-xl font-medium transition-all duration-200 shadow-md hover:shadow-lg flex items-center justify-center gap-2 group-active:scale-95"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Add
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
