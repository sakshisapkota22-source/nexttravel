"use client"
import React, { useEffect } from "react"

export default function Toast({ message, show, onClose, success = true }) {
  
  // Automatically close after 3 seconds
  useEffect(()=>{
    if(show){
      const timer = setTimeout(onClose, 3000)
      return () => clearTimeout(timer)
    }
  }, [show, onClose])

  if(!show) return null

  return (
    <div className={`fixed bottom-8 left-1/2 transform -translate-x-1/2 px-6 py-3 rounded-full text-white font-semibold shadow-lg
      ${success ? "bg-green-500" : "bg-red-500"} transition-all duration-300`}>
      {message}
    </div>
  )
}