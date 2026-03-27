import React from 'react'

const Terms = () => {
  return (
    <div className="section">
      <div className="container max-w-3xl">
        <h1 className="text-4xl font-black mb-8">Terms & Conditions</h1>
        
        <div className="prose text-gray-700 space-y-6">
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-3">Terms of Service</h2>
            <p>Welcome to Forever Young Tours. These terms govern your use of our website and services. By accessing our site or booking a tour, you agree to these terms.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-3">User Responsibilities</h2>
            <p>When using our services, you agree to:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Provide accurate information for bookings</li>
              <li>Comply with all applicable laws and regulations</li>
              <li>Respect the rights and property of others</li>
              <li>Not engage in fraudulent or illegal activities</li>
              <li>Follow all tour guidelines and instructions</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-3">Booking and Cancellation Policies</h2>
            <p>Tour bookings are subject to availability. Cancellations must be made according to the specific tour's cancellation policy. Refund eligibility depends on the time and nature of cancellation.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-3">Liability Limitations</h2>
            <p>Forever Young Tours is not responsible for damages, injuries, or losses resulting from circumstances beyond our control, including but not limited to natural disasters, political events, or personal negligence.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-3">Governing Law</h2>
            <p>These terms are governed by applicable laws. Any disputes shall be resolved according to the jurisdiction and laws that govern Forever Young Tours.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-3">Changes to Terms</h2>
            <p>We reserve the right to modify these terms at any time. Changes will be effective upon posting to our website. Your continued use constitutes acceptance of modified terms.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-3">Contact</h2>
            <p>For questions about these terms, please contact us at legal@iforeveryoungtours.com.</p>
          </section>
        </div>
      </div>
    </div>
  )
}

export default Terms
