export default function ContactPage() {
  return (
    <div className="pt-32 max-w-3xl mx-auto px-6 space-y-10">
      <h2 className="text-4xl font-bold text-blue-900 text-center">Contact Us</h2>
      <p className="text-gray-700 text-center">
        Have questions or want to book your next adventure? Reach out to our travel experts!
      </p>
      <form className="bg-white shadow-lg rounded-lg p-8 space-y-4">
        <input 
          type="text" 
          placeholder="Your Name" 
          className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        <input 
          type="email" 
          placeholder="Your Email" 
          className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        <textarea 
          placeholder="Message" 
          rows={5} 
          className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        <button 
          type="submit" 
          className="w-full bg-blue-600 text-white font-semibold py-2 rounded hover:bg-blue-700 transition"
        >
          Send Message
        </button>
      </form>
      <div className="text-center text-gray-600 mt-6 space-y-2">
        <p>Email: info@travelexplorer.com</p>
        <p>Phone: +1 234 567 890</p>
      </div>
    </div>
  )
}