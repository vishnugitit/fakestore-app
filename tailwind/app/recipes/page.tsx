"use client";
import React, { useEffect, useState } from "react";

const Page = () => {
  const [recipes, setRecipes] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("https://dummyjson.com/recipes")
      .then((res) => res.json())
      .then((data) => {
        setRecipes(data.recipes);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError("Failed to load recipes");
        setLoading(false);
      });
  }, []);

  const filteredRecipes = recipes.filter((recipe) =>
    recipe.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-100 to-yellow-100 p-4 md:p-8">
      <div className="max-w-7xl mx-auto bg-white/80 backdrop-blur-lg shadow-xl rounded-2xl p-4 md:p-6">

        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-6">
          <h1 className="text-xl md:text-3xl font-bold text-gray-800">
            🍽️ Recipes
          </h1>

          <input
            type="text"
            placeholder="Search recipes..."
            className="w-full md:w-80 px-4 py-2 rounded-full border border-gray-300 
                       focus:outline-none focus:ring-2 focus:ring-orange-400"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* ❌ Error */}
        {error && (
          <div className="text-center text-red-500 py-6">
            {error}
          </div>
        )}

        {/* 🔄 Loading Skeleton */}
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

        {/* ✅ Content */}
        {!loading && !error && (
          <>
            {/* MOBILE VIEW */}
            <div className="grid gap-4 sm:grid-cols-2 lg:hidden">
              {filteredRecipes.map((recipe) => (
                <div
                  key={recipe.id}
                  className="bg-white rounded-xl shadow-md p-4 flex gap-4 hover:shadow-lg transition"
                >
                  <img
                    src={recipe.image}
                    alt="recipe"
                    className="h-20 w-20 rounded-lg object-cover"
                  />

                  <div className="flex flex-col justify-between w-full">
                    <h2 className="font-semibold text-gray-800 text-sm">
                      {recipe.name}
                    </h2>

                    <span className="text-xs bg-blue-100 text-blue-600 px-2 py-1 rounded-full w-fit">
                      User #{recipe.userId}
                    </span>

                    <div className="flex justify-between items-center mt-2">
                      <span className="text-yellow-600 font-semibold">
                        ⭐ {recipe.rating}
                      </span>

                      <span className="text-xs text-gray-500">
                        ID: {recipe.id}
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
                    <th className="p-3">Recipe</th>
                    <th className="p-3">User</th>
                    <th className="p-3">Image</th>
                    <th className="p-3">Rating</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredRecipes.map((recipe, index) => (
                    <tr
                      key={recipe.id}
                      className={`border-t hover:bg-orange-50 transition
                      ${index % 2 === 0 ? "bg-white" : "bg-gray-50"}`}
                    >
                      <td className="p-3">{recipe.id}</td>

                      <td className="p-3 font-medium">{recipe.name}</td>

                      <td className="p-3">
                        <span className="bg-blue-100 text-blue-600 px-2 py-1 rounded-full text-xs">
                          User #{recipe.userId}
                        </span>
                      </td>

                      <td className="p-3">
                        <img
                          src={recipe.image}
                          alt="recipe"
                          className="h-12 w-12 rounded-lg object-cover"
                        />
                      </td>

                      <td className="p-3 font-semibold text-yellow-600">
                        ⭐ {recipe.rating}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* EMPTY STATE */}
            {filteredRecipes.length === 0 && (
              <div className="text-center py-6 text-gray-500">
                No recipes found 🍜
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default Page;