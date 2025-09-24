'use client'

import React from 'react'

export default function ContactPage() {
  return (
    <main className="bg-gray-50 text-gray-900">
      <section className="min-h-screen grid md:grid-cols-2">
        {/* Left Side: Branding */}
        <div className="bg-white p-10 flex flex-col justify-center">
          <div className="max-w-md">
            <h1 className="text-4xl font-bold mb-4">Let's work together</h1>
            <p className="text-gray-600 text-lg mb-6">
              We’d love to hear about your next big idea. Tell us a bit about it and we’ll get in touch soon.
            </p>
            <div className="text-sm text-gray-500">
              📞 +92 300 0000000 <br />
              ✉️ hello@example.com <br />
              🕒 Mon–Fri, 9am–5pm
            </div>
          </div>
        </div>

        {/* Right Side: Contact Form */}
        <div className="p-10 bg-gray-100 flex items-center">
          <form className="w-full max-w-md mx-auto space-y-6">
            <div>
              <label htmlFor="name" className="block text-sm font-medium mb-1">
                Name
              </label>
              <input
                type="text"
                id="name"
                placeholder="Your full name"
                required
                className="w-full px-4 py-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium mb-1">
                Email
              </label>
              <input
                type="email"
                id="email"
                placeholder="you@example.com"
                required
                className="w-full px-4 py-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-medium mb-1">
                Message
              </label>
              <textarea
                id="message"
                rows={5}
                placeholder="Write your message here..."
                required
                className="w-full px-4 py-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full bg-indigo-600 text-white py-3 rounded-md hover:bg-indigo-700 transition font-medium"
            >
              Send Message
            </button>
          </form>
        </div>
      </section>
    </main>
  )
}
