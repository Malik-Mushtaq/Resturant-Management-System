import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

const BASE_URL = "http://localhost:3000";

export default function ProductList() {
  const [products, setProducts] = useState([]);
  const [offer, setOffer] = useState(null);

  useEffect(() => {
    // Fetch products
    axios
      .get(`${BASE_URL}/products`)
      .then((res) => setProducts(res.data))
      .catch((err) => console.error("Error fetching products:", err));

    // Fetch offers
    axios
      .get(`${BASE_URL}/offers`)
      .then((res) => {
        const today = new Date();
        const validOffer = res.data.find(
          (o) => new Date(o.validUntil) >= today
        );
        if (validOffer) setOffer(validOffer);
      })
      .catch((err) => console.error("Error fetching offers:", err));
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 via-gray-50 to-white p-8">
      {/* Title */}
      <h1 className="text-4xl font-extrabold text-gray-800 text-center mb-12 tracking-tight">
        ✨ Our Products ✨
      </h1>

      {/* Offer Banner */}
      {offer && (
        <div className="mb-12 relative overflow-hidden rounded-2xl bg-gradient-to-r from-green-400 via-blue-500 to-purple-600 p-1 shadow-lg animate-pulse">
          <div className="bg-white rounded-2xl p-6 flex flex-col md:flex-row items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-gray-800">
                🎉 {offer.title}
              </h2>
              <p className="text-gray-600">{offer.description}</p>
              <p className="text-lg font-semibold text-red-600 mt-2">
                {offer.discount}% OFF
              </p>
              <p className="text-sm text-gray-500">
                Valid until: {new Date(offer.validUntil).toDateString()}
              </p>
            </div>
            <button
              disabled
              className="mt-4 md:mt-0 px-6 py-2 bg-indigo-600 text-white font-medium rounded-lg shadow disabled:opacity-60 disabled:cursor-not-allowed"
            >
              Shop Now
            </button>
          </div>
        </div>
      )}

      {/* Products Grid */}
      <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {products.map((product) => {
          const discountedPrice = offer
            ? (product.price - (product.price * offer.discount) / 100).toFixed(0)
            : product.price;

          return (
            <Link
              key={product.id}
              to={`/Home/products/${product.id}`}
              className="group relative bg-white rounded-2xl shadow-md border border-gray-100 p-6 flex flex-col items-center justify-center text-center transform transition duration-300 hover:-translate-y-2 hover:shadow-2xl"
            >
              {/* Product Name */}
              <h2 className="text-xl font-semibold text-gray-800 mb-2 group-hover:text-indigo-600 transition-colors duration-300">
                {product.name}
              </h2>

              {/* Price Section */}
              {offer ? (
                <div className="flex flex-col items-center">
                  <p className="text-md text-gray-500 line-through">
                    Rs. {product.price}
                  </p>
                  <p className="text-xl text-green-600 font-bold">
                    Rs. {discountedPrice}
                  </p>
                </div>
              ) : (
                <p className="text-lg text-green-600 font-bold mb-1">
                  Rs. {product.price}
                </p>
              )}
            </Link>
          );
        })}
      </div>
    </div>
  );
}
