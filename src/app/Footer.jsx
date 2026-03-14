"use client"
import React, { useState } from "react"

export default function Footer() {
    const [email, setEmail] = useState("")
    const [subscribed, setSubscribed] = useState(false)

    const handleSubscribe = () => {
        if (email.includes("@")) {
            setSubscribed(true)
            setEmail("")
            setTimeout(() => setSubscribed(false), 3000) // hide after 3s
        } else {
            alert("Please enter a valid email.")
        }
    }

    return (
        <footer className="bg-gray-900 text-white mt-12 pt-12">
            <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Company Info */}
                <div>
                    <h2 className="text-2xl font-bold mb-4">TourTravel</h2>
                    <p>123 Ghumti Road<br />Kathmandu, Nepal</p>
                    <p className="mt-2">Phone: +977 9851234567</p>
                    <p>Email: info@travelsite.com</p>
                </div>

                {/* Newsletter */}
                <div>
                    <h3 className="text-xl font-semibold mb-4">Subscribe to our Newsletter</h3>
                    <div className="flex gap-2">
                        <input
                            type="email"
                            placeholder="Enter your email"
                            value={email}
                            onChange={e => setEmail(e.target.value)}
                            className="flex-1 px-3 py-2 rounded-l-md text-gray-900 bg-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                        <button
                            onClick={handleSubscribe}
                            className="px-4 py-2 bg-gradient-to-r from-green-400 to-blue-500 rounded-r-md font-semibold hover:opacity-90 transition"
                        >
                            Subscribe
                        </button>
                    </div>
                    {subscribed && (
                        <p className="mt-2 text-green-400 font-semibold">Subscribed successfully!</p>
                    )}
                </div>

                {/* Social Media */}
                <div>
                    <h3 className="text-xl font-semibold mb-4">Follow Us</h3>
                    <div className="flex gap-4">
                        <a href="#" target="_blank" rel="noreferrer">
                            <img src="https://cdn-icons-png.flaticon.com/512/733/733547.png" alt="Facebook" className="w-6 h-6 hover:opacity-80 transition" />
                        </a>
                        <a href="#" target="_blank" rel="noreferrer">
                            <img src="https://cdn-icons-png.flaticon.com/512/733/733579.png" alt="Twitter" className="w-6 h-6 hover:opacity-80 transition" />
                        </a>
                        <a href="#" target="_blank" rel="noreferrer">
                            <img src="https://cdn-icons-png.flaticon.com/512/733/733558.png" alt="Instagram" className="w-6 h-6 hover:opacity-80 transition" />
                        </a>
                        <a href="#" target="_blank" rel="noreferrer">
                            <img src="https://cdn-icons-png.flaticon.com/512/733/733561.png" alt="LinkedIn" className="w-6 h-6 hover:opacity-80 transition" />
                        </a>
                    </div>
                </div>
            </div>

            <div className="text-center py-6 mt-8 border-t border-gray-700 text-gray-400">
                &copy; {new Date().getFullYear()} TourTravel. All rights reserved.
            </div>
        </footer>
    )
}