"use client"
import { useState, useEffect } from "react"
import { useParams, useRouter } from "next/navigation"
import Toast from "../../components/Toast"
import { useContext } from "react"
import { CartContext } from "../../CartContext"

export default function BookingPage() {
  const { id } = useParams()
  const router = useRouter()
  const { dispatch } = useContext(CartContext)
  const [tour, setTour] = useState(null)

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    cardNumber: "",
    expiry: "",
    cvv: "",
    message: ""
  })

  const [toast, setToast] = useState({show:false, message:"", success:true})
  const [loading, setLoading] = useState(false)

  useEffect(()=>{
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then(res=>res.json())
      .then(data=>{
        const travelTour = {
          id: data.id,
          title: ["Paris Getaway","Bali Adventure","Dubai Luxury","Tokyo Explorer"][data.id%4],
          price: data.price,
          duration: ["3D/2N","5D/4N","4D/3N","4D/3N"][data.id%4],
          location: ["Paris, France","Bali, Indonesia","Dubai, UAE","Tokyo, Japan"][data.id%4]
        }
        setTour(travelTour)
      })
  }, [id])

  const handleChange = e => {
    const { name, value } = e.target
    setFormData(prev=>({...prev, [name]: value}))
  }

  const handleSubmit = e=>{
    e.preventDefault()
    setLoading(true)
    const { name,email,phone,cardNumber,expiry,cvv } = formData
    if(!name||!email||!phone||!cardNumber||!expiry||!cvv){
      setToast({show:true, message:"Please fill all required fields!", success:false})
      setLoading(false)
      return
    }

    setTimeout(()=>{
      const success = Math.random()>0.2
      if(success){
        setToast({show:true, message:"Booking successful! Redirecting...", success:true})
        dispatch({type:"CLEAR_CART"})
        setTimeout(()=>router.push("/"),2000)
      } else {
        setToast({show:true, message:"Booking failed! Check details.", success:false})
      }
      setLoading(false)
    },1500)
  }

  if(!tour) return <div className="pt-32 text-center">Loading tour info...</div>

  return (
    <main className="pt-32 max-w-3xl mx-auto px-6 space-y-6">
      <h1 className="text-3xl font-bold text-blue-900">Booking: {tour.title}</h1>
      <div className="bg-white p-6 rounded-xl shadow-lg space-y-2">
        <p><strong>Location:</strong> {tour.location}</p>
        <p><strong>Duration:</strong> {tour.duration}</p>
        <p><strong>Price:</strong> ${tour.price.toFixed(2)}</p>
      </div>

      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl shadow-lg space-y-4">
        <input name="name" value={formData.name} onChange={handleChange} placeholder="Name" className="w-full p-2 border rounded"/>
        <input name="email" type="email" value={formData.email} onChange={handleChange} placeholder="Email" className="w-full p-2 border rounded"/>
        <input name="phone" value={formData.phone} onChange={handleChange} placeholder="Phone" className="w-full p-2 border rounded"/>
        <input name="cardNumber" value={formData.cardNumber} onChange={handleChange} placeholder="Card Number" className="w-full p-2 border rounded"/>
        <div className="flex gap-4">
          <input name="expiry" value={formData.expiry} onChange={handleChange} placeholder="MM/YY" className="w-full p-2 border rounded"/>
          <input name="cvv" value={formData.cvv} onChange={handleChange} placeholder="CVV" className="w-full p-2 border rounded"/>
        </div>
        <textarea name="message" value={formData.message} onChange={handleChange} placeholder="Message (optional)" className="w-full p-2 border rounded"/>
        <button type="submit" disabled={loading} className="px-6 py-2 bg-green-500 text-white rounded-full font-semibold hover:bg-green-600 transition">
          {loading ? "Submitting..." : "Submit Booking"}
        </button>
      </form>

      <Toast message={toast.message} show={toast.show} onClose={()=>setToast(prev=>({...prev, show:false}))} success={toast.success}/>
    </main>
  )
}