"use client";
import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const Common = () => {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Users", path: "/users" },
    { name: "Products", path: "/products" },
    { name: "Recipes", path: "/recipes" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <nav className="bg-white/80 backdrop-blur-md fixed w-full z-50 top-0 border-b shadow-sm">
      <div className="max-w-screen-xl flex items-center justify-between mx-auto p-4">
        {/* Logo */}
        <Link href="/" className="flex items-center space-x-2 group">
          <img
            src="https://flowbite.com/docs/images/logo.svg"
            className="h-7 transition-transform duration-300 group-hover:scale-110"
            alt="Logo"
          />
          <span className="text-xl font-semibold text-gray-800 group-hover:text-blue-600 transition">
            Power House
          </span>
        </Link>

        {/* Mobile Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 rounded-lg hover:bg-gray-100 active:scale-95 transition"
        >
          ☰
        </button>

        {/* Menu */}
        <div
          className={`${
            isOpen ? "block" : "hidden"
          } absolute top-16 left-0 w-full bg-white shadow-md md:shadow-none md:static md:block md:w-auto`}
        >
          <ul className="flex flex-col md:flex-row md:space-x-8 p-4 md:p-0">
            {navLinks.map((link) => {
              const isActive = pathname === link.path;

              return (
                <li key={link.path}>
                  <Link
                    href={link.path}
                    onClick={() => setIsOpen(false)}
                    className={`relative block py-2 px-3 font-medium transition duration-300
                      
                      ${
                        isActive
                          ? "text-blue-600"
                          : "text-gray-700 hover:text-blue-600"
                      }

                      after:content-[''] after:absolute after:left-0 after:-bottom-1 
                      after:h-[2px] after:w-0 after:bg-blue-600 
                      after:transition-all after:duration-300
                      
                      hover:after:w-full
                      
                      ${isActive ? "after:w-full" : ""}
                      
                      active:scale-95
                    `}
                  >
                    {link.name}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Common;
