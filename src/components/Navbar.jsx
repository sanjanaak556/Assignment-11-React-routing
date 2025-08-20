import React from "react"
import { NavLink } from "react-router-dom"

function Navbar() {
  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <h1 className="text-2xl font-bold text-blue-600">MyReactApp</h1>

        {/* Nav Links */}
        <div className="flex space-x-6">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `transition duration-300 ${isActive ? "text-blue-600 font-bold" : "text-gray-700 hover:text-blue-600"}`}>
            Home
          </NavLink>

          <NavLink
            to="/about"
            className={({ isActive }) =>
              `transition duration-300 ${isActive ? "text-blue-600 font-bold" : "text-gray-700 hover:text-blue-600"}`}>
            About
          </NavLink>

          <NavLink
            to="/user"
            className={({ isActive }) =>
              `transition duration-300 ${isActive ? "text-blue-600 font-bold" : "text-gray-700 hover:text-blue-600"}`}>
            User
          </NavLink>

        </div>
      </div>
    </nav>
  )
}

export default Navbar
