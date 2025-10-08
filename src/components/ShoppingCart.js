import React from "react";
import PropTypes from "prop-types";
import { Trash2, ShoppingBag, Minus, Plus } from "lucide-react";

const ShoppingCart = ({
  cartItems,
  onRemoveItem,
  onUpdateQuantity,
  onCheckout,
  products,
}) => {
  const formatPrice = (price) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(price);
  };

  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const getProductStock = (productId) => {
    const product = products.find((p) => p.id === productId);
    return product ? product.stock : 0;
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6 sticky top-24">
      <div className="flex items-center gap-3 mb-6">
        <ShoppingBag className="h-6 w-6 text-pink-500" />
        <h3 className="text-xl font-semibold text-gray-800">
          Keranjang Belanja
        </h3>
      </div>

      {cartItems.length === 0 ? (
        <div className="text-center py-10">
          <ShoppingBag className="h-16 w-16 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500">Keranjang Anda kosong</p>
        </div>
      ) : (
        <>
          <div className="space-y-4 mb-6 max-h-80 overflow-y-auto pr-2">
            {cartItems.map((item) => (
              <div key={item.id} className="flex items-start gap-4">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-16 h-16 object-cover rounded-md flex-shrink-0"
                />
                <div className="flex-1">
                  <p className="font-medium text-gray-800 text-sm mb-1">
                    {item.name}
                  </p>
                  <p className="text-pink-500 font-semibold text-sm mb-2">
                    {formatPrice(item.price)}
                  </p>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => onUpdateQuantity(item.id, -1)}
                      className="w-6 h-6 bg-gray-200 rounded-full flex items-center justify-center hover:bg-gray-300 transition-colors"
                    >
                      <Minus className="h-3 w-3" />
                    </button>
                    <span className="text-sm font-semibold w-5 text-center">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => onUpdateQuantity(item.id, 1)}
                      disabled={item.quantity >= getProductStock(item.id)}
                      className="w-6 h-6 bg-gray-200 rounded-full flex items-center justify-center hover:bg-gray-300 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <Plus className="h-3 w-3" />
                    </button>
                  </div>
                </div>
                <button
                  onClick={() => onRemoveItem(item.id)}
                  className="text-gray-400 hover:text-red-500 transition-colors"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>

          <div className="border-t border-gray-200 pt-4">
            <div className="flex justify-between items-center mb-4">
              <span className="text-lg font-semibold text-gray-800">Total</span>
              <span className="font-bold text-xl text-pink-500">
                {formatPrice(totalPrice)}
              </span>
            </div>
            <button
              onClick={onCheckout}
              className="w-full bg-pink-500 text-white py-3 px-6 rounded-lg font-semibold hover:bg-pink-600 transition-all duration-300"
            >
              Checkout ({totalItems} item)
            </button>
          </div>
        </>
      )}
    </div>
  );
};

ShoppingCart.propTypes = {
  cartItems: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number.isRequired,
      name: PropTypes.string.isRequired,
      price: PropTypes.number.isRequired,
      originalPrice: PropTypes.number.isRequired,
      image: PropTypes.string.isRequired,
      quantity: PropTypes.number.isRequired,
    })
  ).isRequired,
  onRemoveItem: PropTypes.func.isRequired,
  onUpdateQuantity: PropTypes.func.isRequired,
  onCheckout: PropTypes.func.isRequired,
  products: PropTypes.array.isRequired,
};

export default ShoppingCart;
