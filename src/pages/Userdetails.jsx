import React, { useEffect, useState } from "react"
import { useParams, useNavigate } from "react-router-dom"

function UserDetails() {
    const { id } = useParams()
    const navigate = useNavigate()

    const [user, setUser] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("")

    const userId = Number(id)

    useEffect(() => {
        setLoading(true)
        setError("")

        fetch(`https://jsonplaceholder.typicode.com/users/${userId}`)
            .then((response) => {
                if (!response.ok) {
                    throw new Error("Failed to fetch user details")
                }
                return response.json()
            })
            .then((data) => {
                setUser(data)
                setLoading(false)
            })
            .catch((err) => {
                console.error(err)
                setError(err.message)
                setLoading(false)
            })
    }, [userId])

    //   loading state
    if (loading) {
        return (
            <div className="spinner-container flex justify-center items-center h-screen">
                <div className="w-12 h-12 border-4 border-blue-500 border-dashed rounded-full animate-spin"></div>
                <p className="ml-3 text-blue-600 text-lg font-medium">Loading...</p>
            </div>
        )
    }

    //   error handling
    if (error) {
        return (
            <div className="flex justify-center items-center h-screen text-red-600 text-lg font-semibold">
                {error}
            </div>
        )
    }
    if (!user) {
        return null
    }

    // Handlers for Next and Previous buttons
    const handleNext = () => {
        if (userId >= 10) {
            navigate("/notfound") // redirect to NotFound if last user
        } else {
            navigate(`/user/${userId + 1}`)
        }
    }

    const handlePrevious = () => {
        if (userId > 1) {
            navigate(`/user/${userId - 1}`)
        }
    }

    return (
        <div className="p-8 flex justify-center">
            <div className="card-custom bg-white shadow-lg rounded-xl p-6 max-w-md w-full">
                <h1 className="text-2xl font-bold mb-4 text-blue-600">User {user.id} Details</h1>
                <p className="text-gray-700 mb-2"><strong>Name:</strong> {user.name}</p>
                <p className="text-gray-700 mb-2"><strong>Username:</strong> {user.username}</p>
                <p className="text-gray-700 mb-2"><strong>Email:</strong> {user.email}</p>
                <p className="text-gray-700 mb-2"><strong>Phone:</strong> {user.phone}</p>
                <p className="text-gray-700 mb-2"><strong>Website:</strong> {user.website}</p>
                <p className="text-gray-700 mb-2"><strong>Company:</strong> {user.company?.name}</p>

                {/* button */}
                <div className="flex justify-between mt-6">
                    {userId > 1 && (
                        <button onClick={handlePrevious} className="btn-custom px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition">
                            Previous User
                        </button>
                    )}
                    <button onClick={handleNext} className="btn-custom px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition">
                        Next User
                    </button>
                </div>
            </div>
        </div>
    )
}

export default UserDetails
