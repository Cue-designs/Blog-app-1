import React from 'react'
import { Link } from 'react-router-dom'
import{ FaFaceBook , FaTwitter, FaInstagram } from 'react-icons/fa'
const Footer = () => {
  return (
    <div className="bg-gray-800 text-white p-6">
      <div className="container mx-auto">
        <div className="flex justify-between items-center">
          <Link to="/" className="text-xl font-bold">Blog App</Link>
          <div className="flex space-x-4">
            <Link to="" className="hover:text-blue-400"><FaFacebook /></Link>
            <Link to="" className="hover:text-blue-400"><FaTwitter /></Link>
            <Link to="" className="hover:text-blue-400"><FaInstagram /></Link>
          </div>
        </div>
        <p className="mt-4 text-center">© 2023 Blog App. All rights reserved.</p>
      </div>
    </div>
  )
}

export default Footer