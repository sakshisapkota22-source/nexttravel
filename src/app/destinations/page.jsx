"use client"
import Link from "next/link"
import { useEffect, useState } from "react"

export default function DestinationsPage() {
  const [destinations, setDestinations] = useState([])

  useEffect(()=>{
    fetch("https://fakestoreapi.com/products")
      .then(res=>res.json())
      .then(data=>{
        const travelData = data.map(item=>({
          id: item.id,
          title: ["Paris Getaway","Bali Adventure","Dubai Luxury","Tokyo Explorer"][item.id%4],
          description: ["Romantic city trips","Island adventure","Luxury tours","Cultural discovery"][item.id%4],
          image: [
            "https://images.unsplash.com/photo-1502602898657-3e91760cbb34",
            "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
            "https://images.unsplash.com/photo-1512453979798-5ea266f8880c",
            "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e"
          ][item.id%4],
          price: item.price
        }))
        setDestinations(travelData)
      })
  },[])

  return (
    <main className="pt-32 max-w-7xl mx-auto px-6">
      <h1 className="text-4xl font-bold text-center text-blue-900 mb-12">Explore Our Destinations</h1>
      <div className="grid md:grid-cols-3 gap-8">
        {destinations.map(d=>(
          <Link key={d.id} href={`/destinations/${d.id}`}>
            <div className="bg-white rounded-xl shadow-lg overflow-hidden group hover:shadow-2xl transition cursor-pointer">
              <img 
                src={d.image} 
                className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="p-6">
                <h2 className="text-xl font-semibold mb-2">{d.title}</h2>
                <p className="text-gray-600 mb-3">{d.description}</p>
                <p className="font-bold text-blue-700">${d.price.toFixed(2)}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </main>
  )
}