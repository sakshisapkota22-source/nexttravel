"use client"
import { useParams, useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import Link from "next/link"

export default function TourDetailPage() {
  const { id } = useParams()
  const router = useRouter()
  const [tour, setTour] = useState(null)

  useEffect(()=>{
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then(res=>res.json())
      .then(data=>{
        const travelTour = {
          id: data.id,
          title: ["Paris Getaway","Bali Adventure","Dubai Luxury","Tokyo Explorer"][data.id%4],
          description: [
            "Enjoy a romantic city trip through Paris with guided tours of iconic landmarks.",
            "Experience Bali's beaches, culture, and adventure activities in this 5-day package.",
            "Luxury stay in Dubai with desert safaris, city tours, and fine dining.",
            "Explore Tokyo's vibrant city, culture, and culinary delights over 4 days."
          ][data.id%4],
          image: [
            "https://images.unsplash.com/photo-1502602898657-3e91760cbb34",
            "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
            "https://images.unsplash.com/photo-1512453979798-5ea266f8880c",
            "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e"
          ][data.id%4],
          price: data.price,
          duration: ["3 Days / 2 Nights","5 Days / 4 Nights","4 Days / 3 Nights","4 Days / 3 Nights"][data.id%4],
          location: ["Paris, France","Bali, Indonesia","Dubai, UAE","Tokyo, Japan"][data.id%4],
          highlights: [
            ["Eiffel Tower visit","Seine river cruise","Louvre museum tour"],
            ["Beach hopping","Temple visits","Adventure sports"],
            ["Desert safari","Burj Khalifa visit","Luxury dining"],
            ["Shibuya crossing","Tsukiji market","Cultural experiences"]
          ][data.id%4],
          rating: (4 + (data.id % 2) * 0.5) // example rating 4.0, 4.5
        }
        setTour(travelTour)
      })
  },[id])

  if(!tour) return <div className="pt-32 text-center">Loading...</div>

  return (
    <main className="pt-32 max-w-4xl mx-auto px-6 space-y-8">
      <h1 className="text-4xl font-bold text-blue-900">{tour.title}</h1>
      <img 
        src={tour.image} 
        className="w-full h-96 object-cover rounded-xl shadow-lg"
      />

      <div className="flex justify-between items-center text-gray-700">
        <p className="font-semibold">Location: {tour.location}</p>
        <p className="font-semibold">Duration: {tour.duration}</p>
        <p className="font-semibold">Rating: {tour.rating} ⭐</p>
      </div>

      <p className="text-gray-700 text-lg">{tour.description}</p>

      <div>
        <h2 className="text-xl font-semibold mb-2">Highlights:</h2>
        <ul className="list-disc list-inside text-gray-600">
          {tour.highlights.map((h,i)=>(
            <li key={i}>{h}</li>
          ))}
        </ul>
      </div>

      <p className="font-bold text-xl text-blue-700">Price: ${tour.price.toFixed(2)}</p>

      <div className="flex gap-4">
        <Link href="/destinations" className="px-6 py-2 bg-blue-600 text-white rounded-full font-semibold hover:bg-blue-700 transition">
          Back to Destinations
        </Link>

        {/* Updated Book Now button */}
        <button  
          onClick={() => router.push(`/booking/${tour.id}`)} 
          className="px-6 py-2 bg-green-500 text-white rounded-full font-semibold hover:bg-green-600 transition"
        >
          Book Now
        </button>
      </div>
    </main>
  )
}