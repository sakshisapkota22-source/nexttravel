export default function AboutPage() {
  return (
    <div className="pt-32 max-w-5xl mx-auto px-6 space-y-10">
      <h2 className="text-4xl font-bold text-blue-900 text-center">About TravelExplorer</h2>
      <p className="text-gray-700 text-lg text-center">
        TravelExplorer is dedicated to providing premium travel experiences worldwide. 
        We curate unforgettable trips and adventures, ensuring comfort, quality, and excitement at every destination.
      </p>
      <div className="grid md:grid-cols-3 gap-8 text-center">
        <div className="p-6 bg-white shadow-lg rounded-lg hover:shadow-2xl transition">
          <h3 className="text-xl font-semibold mb-2">Expert Guides</h3>
          <p className="text-gray-600">Our guides know each destination inside-out for a safe and memorable experience.</p>
        </div>
        <div className="p-6 bg-white shadow-lg rounded-lg hover:shadow-2xl transition">
          <h3 className="text-xl font-semibold mb-2">Curated Experiences</h3>
          <p className="text-gray-600">Each tour is carefully selected to provide cultural, adventurous, and luxury experiences.</p>
        </div>
        <div className="p-6 bg-white shadow-lg rounded-lg hover:shadow-2xl transition">
          <h3 className="text-xl font-semibold mb-2">24/7 Support</h3>
          <p className="text-gray-600">Our travel experts are available anytime to help plan and assist during your trip.</p>
        </div>
      </div>
    </div>
  )
}