"use client"
import React, { useContext, useState } from "react"
import Link from "next/link"
import { CartContext } from "../CartContext"
import Toast from "../components/Toast"

export default function CartPage() {
  const { state, dispatch } = useContext(CartContext)
  const [checkoutToast, setCheckoutToast] = useState(false)
  const [summary, setSummary] = useState([])
  const totalPrice = state.cart.reduce((acc, item) => acc + item.price * item.qty, 0)

  const handleCheckout = () => {
    if(state.cart.length === 0) return
    setSummary(state.cart.map(item=>({title: item.title, qty: item.qty, price: item.price})))
    setCheckoutToast(true)
    dispatch({ type: "CLEAR_CART" }) // empty cart after showing summary
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-16 space-y-8">
      <h1 className="text-4xl font-bold text-white mb-8">Your Cart</h1>

      {state.cart.length === 0 && summary.length===0 ? (
        <div className="text-center text-gray-300 space-y-4">
          <p>Your cart is empty.</p>
          <Link href="/" className="inline-block px-6 py-3 bg-gradient-to-r from-pink-500 to-indigo-500 text-white rounded-full font-semibold hover:opacity-90 transition">
            Continue Shopping
          </Link>
        </div>
      ) : summary.length>0 ? (
        <div className="bg-slate-800 p-6 rounded-xl shadow-lg text-white space-y-4">
          <h2 className="text-2xl font-semibold">Checkout Summary</h2>
          <ul className="list-disc list-inside">
            {summary.map((item,i)=>(
              <li key={i}>{item.title} x {item.qty} - ${ (item.price*item.qty).toFixed(2) }</li>
            ))}
          </ul>
          <p className="font-bold text-xl mt-2">Total: ${totalPrice.toFixed(2)}</p>
          <Link href="/" className="inline-block mt-4 px-6 py-3 bg-gradient-to-r from-pink-500 to-indigo-500 text-white rounded-full font-semibold hover:opacity-90 transition">
            Continue Shopping
          </Link>
        </div>
      ) : (
        <div className="space-y-6">
          {state.cart.map(item => (
            <div key={item.id} className="flex flex-col md:flex-row items-center justify-between bg-slate-800 p-4 rounded-lg shadow-lg">
              <img src={item.thumbnail || item.image} alt={item.title} className="w-32 h-32 object-contain rounded-md mb-4 md:mb-0"/>
              <div className="flex-1 md:ml-6 text-white">
                <h2 className="text-xl font-semibold">{item.title}</h2>
                <p className="text-gray-300 mt-1">${item.price.toFixed(2)}</p>
                <div className="mt-2 flex items-center gap-2">
                  <button onClick={()=>dispatch({type:"DECREASE_QTY", payload: item.id})} className="px-3 py-1 rounded-full bg-gray-700 hover:bg-gray-600 transition">-</button>
                  <span className="px-3 py-1 bg-gray-800 rounded">{item.qty}</span>
                  <button onClick={()=>dispatch({type:"INCREASE_QTY", payload: item.id})} className="px-3 py-1 rounded-full bg-gray-700 hover:bg-gray-600 transition">+</button>
                  <button onClick={()=>dispatch({type:"REMOVE_ITEM", payload:item.id})} className="ml-4 px-4 py-1 bg-red-600 hover:bg-red-700 rounded-full text-white transition">Remove</button>
                </div>
              </div>
            </div>
          ))}
          <div className="flex justify-end mt-6 text-white">
            <div className="text-right">
              <p className="text-xl font-semibold">Subtotal: ${totalPrice.toFixed(2)}</p>
              <button onClick={handleCheckout} className="mt-3 px-6 py-3 rounded-full bg-gradient-to-r from-pink-500 to-indigo-500 text-white font-semibold hover:opacity-90 transition">
                Checkout
              </button>
            </div>
          </div>
        </div>
      )}

      <Toast message="Checkout successful!" show={checkoutToast} onClose={()=>setCheckoutToast(false)} success={true} />
    </div>
  )
}