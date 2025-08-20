import React, { useEffect, useState } from "react"
import { Link } from "react-router-dom"

function User() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch users")
        }
        return response.json()
      })
      .then((data) => {
        setUsers(data)
        setLoading(false)
      })
      .catch((err) => {
        console.error(err)
        setError(err.message) // show error message
        setLoading(false)
      })
  }, [])

  // loading state
  if (loading) {
    return (
      <div className="spinner-container flex justify-center items-center h-screen">
        <div className="w-12 h-12 border-4 border-blue-500 border-dashed rounded-full animate-spin"></div>
        <p className="ml-3 text-blue-600 text-lg font-medium">Loading users...</p>
      </div>
    )
  }

  // handling error
  if (error) {
    return (
      <div className="flex justify-center items-center h-screen text-red-600 text-lg font-semibold">
        {error}
      </div>
    )
  }

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-8 text-center text-blue-600">User Information</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {
          users.map((user) => (
            <div key={user.id} className="card-custom bg-white shadow-md rounded-xl p-6 flex flex-col items-center">
              <h2 className="text-xl font-semibold mb-4">User {user.id}</h2>
              <p className="text-gray-600 mb-2">{user.name}</p>
              <Link to={`/user/${user.id}`}
                className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition">
                View Details
              </Link>
            </div>
          ))
        }
      </div>
    </div>
  )
}

export default User


