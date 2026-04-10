"use client";
import React, { useEffect, useState } from "react";

const Page = () => {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data.products);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError("Failed to load products");
        setLoading(false);
      });
  }, []);

  const filteredProducts = products.filter((product) =>
    product.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 p-4 md:p-8">
      <div className="max-w-7xl mx-auto bg-white/80 backdrop-blur-lg shadow-xl rounded-2xl p-4 md:p-6">

        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
          <h1 className="text-xl md:text-3xl font-bold text-gray-800">
            Products
          </h1>

          <input
            type="text"
            placeholder="Search products..."
            className="w-full md:w-80 px-4 py-2 rounded-full border border-gray-300 
                       focus:outline-none focus:ring-2 focus:ring-blue-400"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* ================= ERROR ================= */}
        {error && (
          <div className="text-center text-red-500 py-6">
            {error}
          </div>
        )}

        {/* ================= LOADING (SKELETON) ================= */}
        {loading && (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                className="bg-white p-4 rounded-xl shadow animate-pulse flex gap-4"
              >
                <div className="h-20 w-20 bg-gray-300 rounded"></div>
                <div className="flex-1">
                  <div className="h-4 bg-gray-300 rounded w-3/4 mb-2"></div>
                  <div className="h-4 bg-gray-300 rounded w-1/2 mb-2"></div>
                  <div className="h-4 bg-gray-300 rounded w-1/4"></div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* ================= CONTENT ================= */}
        {!loading && !error && (
          <>
            {/* MOBILE VIEW */}
            <div className="grid gap-4 sm:grid-cols-2 lg:hidden">
              {filteredProducts.map((product) => (
                <div
                  key={product.id}
                  className="bg-white rounded-xl shadow-md p-4 flex gap-4 hover:shadow-lg transition"
                >
                  <img
                    src={product.thumbnail}
                    alt="product"
                    className="h-20 w-20 rounded-lg object-cover"
                  />

                  <div className="flex flex-col justify-between w-full">
                    <h2 className="font-semibold text-gray-800 text-sm">
                      {product.title}
                    </h2>

                    <span className="text-xs bg-blue-100 text-blue-600 px-2 py-1 rounded-full w-fit">
                      {product.category}
                    </span>

                    <div className="flex justify-between items-center mt-2">
                      <span className="text-green-600 font-bold">
                        ${product.price}
                      </span>

                      <span className="text-xs text-gray-500">
                        ⭐ {product.rating}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* DESKTOP VIEW */}
            <div className="hidden lg:block overflow-x-auto rounded-xl mt-4">
              <table className="w-full text-sm text-gray-700">
                <thead className="bg-gray-100 sticky top-0">
                  <tr className="text-left">
                    <th className="p-3">ID</th>
                    <th className="p-3">Product</th>
                    <th className="p-3">Category</th>
                    <th className="p-3">Price</th>
                    <th className="p-3">Rating</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredProducts.map((product, index) => (
                    <tr
                      key={product.id}
                      className={`border-t hover:bg-blue-50 transition
                      ${index % 2 === 0 ? "bg-white" : "bg-gray-50"}`}
                    >
                      <td className="p-3">{product.id}</td>

                      <td className="p-3 flex items-center gap-3">
                        <img
                          src={product.thumbnail}
                          alt="product"
                          className="h-10 w-10 rounded object-cover"
                        />
                        {product.title}
                      </td>

                      <td className="p-3">
                        <span className="bg-blue-100 text-blue-600 px-2 py-1 rounded-full text-xs">
                          {product.category}
                        </span>
                      </td>

                      <td className="p-3 text-green-600 font-semibold">
                        ${product.price}
                      </td>

                      <td className="p-3">⭐ {product.rating}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* EMPTY STATE */}
            {filteredProducts.length === 0 && (
              <div className="text-center py-6 text-gray-500">
                No products found 😕
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default Page;