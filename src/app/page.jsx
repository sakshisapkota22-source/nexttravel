"use client"
import Link from "next/link"
import { useEffect, useState } from "react"

export default function HomePage() {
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
    <main className="pt-24">

      <section className="h-[80vh] bg-cover bg-center flex items-center justify-center text-white" style={{backgroundImage:"url(https://images.unsplash.com/photo-1501785888041-af3ef285b470)"}}>
        <div className="bg-black/40 p-10 rounded-xl text-center">
          <h1 className="text-5xl font-bold mb-4">Discover Your Next Adventure</h1>
          <p className="text-xl mb-6">Explore curated destinations around the world</p>
          <Link href="/destinations" className="bg-blue-600 px-8 py-3 rounded-full font-semibold hover:bg-blue-700 transition">Explore Destinations</Link>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-24">
        <h2 className="text-4xl font-bold text-center mb-16">Popular Destinations</h2>
        <div className="grid md:grid-cols-4 gap-8">
          {destinations.map(d=>(
            <Link key={d.id} href={`/destinations`}>
              <div className="relative rounded-xl overflow-hidden shadow-lg group hover:shadow-2xl transition">
                <img src={d.image} className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"/>
                <div className="absolute inset-0 bg-black/30 flex items-end p-4">
                  <h3 className="text-white text-xl font-semibold">{d.title}</h3>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-blue-50 py-24">
        <div className="max-w-6xl mx-auto text-center px-6">
          <h2 className="text-4xl font-bold mb-12">Why Travel With Us</h2>
          <div className="grid md:grid-cols-3 gap-12">
            <div>
              <h3 className="text-xl font-semibold mb-3">Best Prices</h3>
              <p className="text-gray-600">Affordable trips and travel experiences worldwide.</p>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-3">Premium Hotels</h3>
              <p className="text-gray-600">Carefully selected hotels for comfort and quality.</p>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-3">24/7 Support</h3>
              <p className="text-gray-600">Our travel experts are always ready to assist you.</p>
            </div>
          </div>
        </div>
      </section>

    </main>
  )
}