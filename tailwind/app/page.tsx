"use client";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function Home() {
  const [loading, setLoading] = useState(true);

  // simulate loading (or remove if using real API later)
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1200); // 1.2 sec delay

    return () => clearTimeout(timer);
  }, []);

  // 🔄 Loader UI
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="flex flex-col items-center gap-4">
          <div className="h-12 w-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-gray-600">Loading Dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200">

      {/* Hero Section */}
      <section className="pt-24 pb-16 px-4 md:px-8 text-center">
        <h1 className="text-3xl md:text-5xl font-bold text-gray-800 mb-4">
          🚀 Welcome to Dashboard
        </h1>

        <p className="text-gray-600 max-w-2xl mx-auto mb-6">
          Manage Users, Products, and Recipes with a clean, modern, and responsive UI built using Next.js and Tailwind CSS.
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Link
            href="/products"
            className="px-6 py-3 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition"
          >
            Explore Products
          </Link>

          <Link
            href="/users"
            className="px-6 py-3 bg-green-800 text-white rounded-lg shadow hover:bg-gray-900 transition"
          >
            View Users
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="px-4 md:px-8 pb-16">
        <div className="max-w-7xl mx-auto grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

          {/* Users */}
          <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition">
            <h2 className="text-xl font-semibold mb-2">👥 Users</h2>
            <p className="text-gray-600 mb-4">
              Browse and search users with profile details and location.
            </p>
            <Link href="/users" className="text-blue-600 font-medium hover:underline">
              Go to Users →
            </Link>
          </div>

          {/* Products */}
          <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition">
            <h2 className="text-xl font-semibold mb-2">🛍️ Products</h2>
            <p className="text-gray-600 mb-4">
              Explore products with categories, pricing, and ratings.
            </p>
            <Link href="/products" className="text-blue-600 font-medium hover:underline">
              Go to Products →
            </Link>
          </div>

          {/* Recipes */}
          <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition">
            <h2 className="text-xl font-semibold mb-2">🍽️ Recipes</h2>
            <p className="text-gray-600 mb-4">
              Discover recipes with ratings and images.
            </p>
            <Link href="/recipes" className="text-blue-600 font-medium hover:underline">
              Go to Recipes →
            </Link>
          </div>

        </div>
      </section>

      {/* CTA */}
      <section className="bg-white text-black py-12 text-center px-4">
        <h2 className="text-2xl md:text-3xl font-bold mb-4">
          Ready to Explore?
        </h2>
        <p className="mb-6">
          Start navigating through Users, Products, and Recipes now.
        </p>
        <Link
          href="/products"
          className="px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition"
        >
          Get Started
        </Link>
      </section>
    </div>
  );
}