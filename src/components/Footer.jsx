import React from "react"

function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-6">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between">
        <p className="text-sm">
          &copy; {new Date().getFullYear()} <span className="font-semibold text-white">Sanjana Mahesh</span>. All Rights Reserved.
        </p>

        <div className="flex space-x-4 mt-3 md:mt-0">
          <a href="#privacy" className="hover:text-white transition duration-300 text-sm">Privacy Policy</a>
          <a href="#terms" className="hover:text-white transition duration-300 text-sm">Terms of Service </a>
        </div>
      </div>
    </footer>
  )
}

export default Footer
