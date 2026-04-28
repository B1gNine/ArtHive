import React from 'react'
import { Link } from 'react-router-dom'

const ForgotPassword = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
        <form className="w-full max-w-lg p-6 bg-gray-100 shadow-sm rounded-lg space-y-4">
        <h2 className="text-3xl font-bold text-center mb-4">Forgot Password</h2>
        <div className="relative mb-4 mt-8">
            <input
            type="email"
            name="email"
            placeholder="Enter your Email"
            required
            className="mt-1 w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
            />
            </div>
            <button className='w-full py-2 rounded-lg text-white bg-blue-500'>Send Email</button>
            <p className="text-center text-sm mt-1">
                Back to <Link to="/sign-in" className="text-blue-400">Login</Link>
            </p>
        </form>
    </div>
  )
}

export default ForgotPassword
