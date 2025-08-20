import React from "react"
import { Link } from "react-router-dom"

function Home() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 px-6">
      <div className="text-center max-w-2xl">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
          Welcome to My React App
        </h1>
        <p className="text-lg text-gray-600 mb-8">
          This is a simple multi-page application built using React Router.
          Explore different pages and learn more about how React makes
          building UIs simple and powerful.
        </p>
        <Link to="/about">
          <button className="px-6 py-3 bg-blue-600 text-white rounded-2xl shadow-md hover:bg-blue-700 transition duration-300">
            Learn More
          </button>
        </Link>
      </div>
    </div>
  )
}

export default Home
