"use client"
import React, { useContext } from "react"
import Link from "next/link"
import { CartContext } from "./CartContext"

export default function Header() {
  const { state } = useContext(CartContext)
  const cartCount = state.cart.reduce((acc, item) => acc + item.qty, 0)

  return (
    <header className="fixed w-full top-0 z-50 bg-white shadow-md flex justify-between items-center px-8 py-4">
      {/* Logo + Site Name */}
      <Link href="/" className="flex items-center gap-2">
        <img
          src="https://static.vecteezy.com/system/resources/previews/000/620/372/original/aircraft-airplane-airline-logo-label-journey-air-travel-airliner-symbol-vector-illustration.jpg"
          alt="TravelSite Logo"
          className="w-30 h-20"
        />
        <span className="text-2xl font-bold text-blue-900">TourTravel</span>
      </Link>

      {/* Navigation */}
      <nav className="flex items-center gap-6">
        {/* Pages with hover underline */}
        <Link
          href="/"
          className="relative group font-semibold text-gray-800 hover:text-blue-900 transition"
        >
          Home
          <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-blue-900 transition-all group-hover:w-full"></span>
        </Link>

        <Link
          href="/destinations"
          className="relative group font-semibold text-gray-800 hover:text-blue-900 transition"
        >
          Destinations
          <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-blue-900 transition-all group-hover:w-full"></span>
        </Link>

        <Link
          href="/about"
          className="relative group font-semibold text-gray-800 hover:text-blue-900 transition"
        >
          About
          <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-blue-900 transition-all group-hover:w-full"></span>
        </Link>

        <Link
          href="/contact"
          className="relative group font-semibold text-gray-800 hover:text-blue-900 transition"
        >
          Contact
          <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-blue-900 transition-all group-hover:w-full"></span>
        </Link>

        {/* Cart Button */}
        <Link
          href="/cart"
          className="relative px-4 py-2 bg-gradient-to-r from-pink-500 to-indigo-500 text-white rounded-full font-semibold hover:opacity-90 transition"
        >
          Cart
          {cartCount > 0 && (
            <span className="absolute -top-2 -right-2 bg-red-600 w-6 h-6 flex items-center justify-center text-xs rounded-full shadow-md">
              {cartCount}
            </span>
          )}
        </Link>
      </nav>
    </header>
  )
}