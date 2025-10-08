import React from 'react';
import PropTypes from 'prop-types';
import { ShoppingCart, Star } from 'lucide-react';

const ProductCard = ({ product, onAddToCart }) => {
  const formatPrice = (price) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency', currency: 'IDR', minimumFractionDigits: 0
    }).format(price);
  };

  const isOutOfStock = product.stock === 0;
  const hasDiscount = product.discount > 0;
  const finalPrice = hasDiscount
    ? Math.round(product.originalPrice * (1 - product.discount / 100))
    : product.originalPrice;

  return (
    <div className="bg-white rounded-lg overflow-hidden border border-gray-100 group transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
      <div className="relative">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-56 object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 transition-opacity duration-300 flex items-center justify-center">
          <button
            onClick={() => onAddToCart({ ...product, price: finalPrice })}
            disabled={isOutOfStock}
            className="flex items-center gap-2 px-6 py-3 bg-white text-gray-800 font-semibold rounded-full transform scale-0 group-hover:scale-100 transition-transform duration-300 disabled:bg-gray-200 disabled:text-gray-400"
          >
            <ShoppingCart className="h-5 w-5" />
            {isOutOfStock ? 'Habis' : 'Add to Cart'}
          </button>
        </div>

        {hasDiscount && (
          <span className="absolute top-3 left-3 bg-pink-500 text-white text-xs font-bold px-3 py-1 rounded-full">
            -{product.discount}%
          </span>
        )}
      </div>

      <div className="p-4">
        <p className="text-xs text-gray-500 mb-1">{product.category}</p>
        <h3 className="text-md font-semibold text-gray-800 truncate mb-2 h-6">
          {product.name}
        </h3>
        
        <div className="flex items-baseline gap-2 mb-3">
          <span className="text-xl font-bold text-pink-500">
            {formatPrice(finalPrice)}
          </span>
          {hasDiscount && (
            <span className="text-sm text-gray-400 line-through">
              {formatPrice(product.originalPrice)}
            </span>
          )}
        </div>

        <div className="flex justify-between items-center text-xs text-gray-600 border-t pt-2">
          <div className="flex items-center gap-1">
            <Star className="h-3 w-3 text-yellow-400 fill-current" />
            <span>4.5 (20)</span>
          </div>
          <span className={isOutOfStock ? 'text-red-500 font-semibold' : 'text-green-600'}>
            {isOutOfStock ? 'Stok Habis' : `Sisa ${product.stock}`}
          </span>
        </div>
      </div>
    </div>
  );
};

ProductCard.propTypes = {
  product: PropTypes.shape({
    id: PropTypes.number.isRequired,
    name: PropTypes.string.isRequired,
    originalPrice: PropTypes.number.isRequired,
    discount: PropTypes.number,
    category: PropTypes.string.isRequired,
    image: PropTypes.string.isRequired,
    description: PropTypes.string,
    stock: PropTypes.number.isRequired
  }).isRequired,
  onAddToCart: PropTypes.func.isRequired
};

export default ProductCard;