import React from 'react'
import { Link } from 'react-router-dom'

const CreateYourOwnTour = () => {
  return (
    <div>
      <section className="hero-section">
        <div className="container py-24 text-center">
          <h1 className="text-5xl font-black mb-6">Create Your Own Tour</h1>
          <p className="text-xl max-w-3xl mx-auto text-sky-100">Design a custom travel experience tailored to your vision, schedule, and preferences.</p>
        </div>
      </section>

      <section className="section">
        <div className="container max-w-3xl">
          <div className="card">
            <h2 className="text-3xl font-bold mb-6">Let's Build Your Perfect Journey</h2>
            <p className="text-gray-600 mb-6">Tell us your destination, dates, group size, and travel style—our team will propose a structured plan that matches your vision. From intimate getaways to corporate group travel, we'll create an unforgettable experience.</p>
            
            <div className="bg-gray-50 p-8 rounded-lg mb-8">
              <h3 className="text-xl font-bold text-gray-900 mb-4">What We Need From You</h3>
              <ul className="space-y-3 text-gray-700">
                <li className="flex gap-3">
                  <span className="text-sky-500 font-bold">1.</span>
                  <span><strong>Destination:</strong> Where would you like to go?</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-sky-500 font-bold">2.</span>
                  <span><strong>Dates:</strong> When are you looking to travel?</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-sky-500 font-bold">3.</span>
                  <span><strong>Group Size:</strong> How many travelers?</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-sky-500 font-bold">4.</span>
                  <span><strong>Travel Style:</strong> Adventure, culture, luxury, or mixed?</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-sky-500 font-bold">5.</span>
                  <span><strong>Budget:</strong> What's your approximate budget range?</span>
                </li>
              </ul>
            </div>

            <Link to="/contact" className="btn btn-primary py-4 px-8 text-lg">Start Planning</Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default CreateYourOwnTour
