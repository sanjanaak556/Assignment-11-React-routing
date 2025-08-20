import React from "react"
import { Link } from "react-router-dom"

function About() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 px-6">
      <div className="bg-white shadow-lg rounded-2xl p-8 max-w-2xl text-center">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">
          About this App
        </h1>
        <p className="text-gray-600 text-lg mb-6">
          This application is built to demonstrate the power of
          <span className="font-semibold"> React Router</span> for creating
          multi-page apps in React. It also showcases how to fetch and
          display data from external APIs in a beginner-friendly way.
        </p>

        <div className="text-left space-y-4">

          {/* Purpose */}
          <div>
            <h2 className="text-xl font-semibold text-gray-700">🎯 Purpose</h2>
            <p className="text-gray-600">
              The goal of this app is to help beginners understand routing in
              React, page navigation, and working with APIs while keeping the
              project simple and practical.
            </p>
          </div>

          {/* Features */}
          <div>
            <h2 className="text-xl font-semibold text-gray-700">⚡ Features</h2>
            <ul className="list-disc list-inside text-gray-600">
              <li>Navigation between multiple pages (Home, About, User)</li>
              <li>Fetching and displaying user data from an API</li>
              <li>Clean and modern UI styled with Tailwind CSS</li>
              <li>Beginner-friendly project structure</li>
            </ul>
          </div>

          {/* Technologies Used */}
          <div>
            <h2 className="text-xl font-semibold text-gray-700">🛠 Technologies Used</h2>
            <p className="text-gray-600">
              <span className="font-medium">React</span> for building the UI,
              <span className="font-medium"> React Router</span> for navigation, and
              <span className="font-medium"> Tailwind CSS</span> for styling.
            </p>
          </div>

          {/* Back to Home Button */}
          <Link to="/">
            <button className="px-6 py-3 bg-blue-600 text-white rounded-xl shadow-md hover:bg-blue-700 transition duration-300">
              ⬅ Back to Home
            </button>
          </Link>

        </div>
      </div>
    </div>
  )
}

export default About
