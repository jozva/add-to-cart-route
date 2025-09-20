import React from "react";

function ProductCard({ product, addToCart }) {
  return (
    <div className="bg-white p-4 rounded-lg shadow-md flex flex-col">
      <img
        src={product.image}
        alt={product.title}
        className="h-40 object-contain mb-4 mx-auto"
      />
      <h3 className="font-semibold text-lg mb-2 line-clamp-1">{product.title}</h3>
      <p className="text-gray-600 text-sm mb-2 line-clamp-2">{product.description}</p>
      <span className="font-bold text-blue-600 mb-3">${product.price}</span>
      <button
        onClick={() => addToCart(product)}
        className="bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 mt-auto"
      >
        Add to Cart
      </button>
    </div>
  );
}

export default ProductCard;
