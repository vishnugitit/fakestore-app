"use client";
import { useEffect, useState } from "react";

export default function Users() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("https://dummyjson.com/users")
      .then((res) => res.json())
      .then((data) => {
        setUsers(data.users);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError("Failed to load users");
        setLoading(false);
      });
  }, []);

  const filteredUsers = users.filter((user) =>
    `${user.firstName} ${user.lastName}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 p-4 md:p-8">
      <div className="max-w-7xl mx-auto bg-white/80 backdrop-blur-lg shadow-xl rounded-2xl p-4 md:p-6">

        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
          <h1 className="text-xl md:text-3xl font-bold text-gray-800">
            Users
          </h1>

          <input
            type="text"
            placeholder="Search users..."
            className="w-full md:w-80 px-4 py-2 rounded-full border border-gray-300 
                       focus:outline-none focus:ring-2 focus:ring-blue-400"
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
                <div className="h-16 w-16 bg-gray-300 rounded-full"></div>
                <div className="flex-1">
                  <div className="h-4 bg-gray-300 rounded w-3/4 mb-2"></div>
                  <div className="h-3 bg-gray-300 rounded w-1/2 mb-2"></div>
                  <div className="h-3 bg-gray-300 rounded w-2/3"></div>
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
              {filteredUsers.map((user) => (
                <div
                  key={user.id}
                  className="bg-white rounded-xl shadow-md p-4 flex gap-4 hover:shadow-lg transition"
                >
                  <img
                    src={user.image}
                    alt="user"
                    className="h-16 w-16 rounded-full object-cover"
                  />

                  <div className="flex flex-col justify-between w-full">
                    <div>
                      <h2 className="font-semibold text-gray-800 text-sm">
                        {user.firstName} {user.lastName}
                      </h2>
                      <p className="text-xs text-gray-500">
                        @{user.username}
                      </p>
                    </div>

                    <p className="text-xs text-blue-600">
                      {user.email}
                    </p>

                    <div className="flex justify-between items-center mt-2">
                      <span className="text-xs text-gray-600">
                        📞 {user.phone}
                      </span>

                      <span className="text-xs bg-green-100 text-green-600 px-2 py-1 rounded-full">
                        {user.address?.city}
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
                    <th className="p-3">User</th>
                    <th className="p-3">Email</th>
                    <th className="p-3">Phone</th>
                    <th className="p-3">Location</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredUsers.map((user, index) => (
                    <tr
                      key={user.id}
                      className={`border-t hover:bg-blue-50 transition
                      ${index % 2 === 0 ? "bg-white" : "bg-gray-50"}`}
                    >
                      <td className="p-3">{user.id}</td>

                      <td className="p-3 flex items-center gap-3">
                        <img
                          src={user.image}
                          alt="user"
                          className="h-10 w-10 rounded-full object-cover"
                        />
                        <div>
                          <div className="font-medium">
                            {user.firstName} {user.lastName}
                          </div>
                          <div className="text-xs text-gray-500">
                            @{user.username}
                          </div>
                        </div>
                      </td>

                      <td className="p-3 text-blue-600">
                        {user.email}
                      </td>

                      <td className="p-3">{user.phone}</td>

                      <td className="p-3">
                        <span className="bg-green-100 text-green-600 px-2 py-1 rounded-full text-xs">
                          {user.address?.city}, {user.address?.country}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* EMPTY STATE */}
            {filteredUsers.length === 0 && (
              <div className="text-center py-6 text-gray-500">
                No users found 😕
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}