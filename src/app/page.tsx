'use client'

import React from 'react'

export default function HomePage() {
  return (
    <main className="min-h-screen flex bg-white text-gray-900">

      {/* Sidebar */}
      <aside className="hidden md:flex flex-col w-64 h-screen p-6 bg-gray-100 fixed left-0 top-0 border-r border-gray-200">
        <h1 className="text-2xl font-bold text-indigo-600 mb-10">WebPro</h1>
        <nav className="space-y-4 text-gray-700 text-sm">
          <a href="#intro" className="hover:text-indigo-600">Intro</a>
          <a href="#services" className="hover:text-indigo-600">Services</a>
          <a href="#work" className="hover:text-indigo-600">Work</a>
          <a href="/contact" className="hover:text-indigo-600">Contact</a>
        </nav>
      </aside>

      {/* Main Content */}
      <div className="flex-1 ml-0 md:ml-64 px-6 py-20 space-y-32 max-w-4xl mx-auto">

        {/* Section 1: Intro */}
        <section id="intro">
          <h2 className="text-4xl font-bold mb-4">We Build Beautiful Web Experiences</h2>
          <p className="text-gray-600 text-lg">
            Welcome to WebPro — a minimal design-focused development studio. We help startups and creators launch powerful, fast, and stunning web platforms.
          </p>
        </section>

        {/* Section 2: Services */}
        <section id="services">
          <h3 className="text-2xl font-semibold mb-4">What We Do</h3>
          <ul className="space-y-4 text-gray-700 list-disc pl-5">
            <li>Custom website and SaaS development</li>
            <li>Modern UI/UX design with Tailwind</li>
            <li>Headless CMS & API integration</li>
            <li>Landing pages, MVPs, and prototypes</li>
          </ul>
        </section>

        {/* Section 3: Work */}
        <section id="work">
          <h3 className="text-2xl font-semibold mb-4">Selected Projects</h3>
          <div className="space-y-6">
            <div className="bg-gray-100 p-4 rounded-md">
              <h4 className="font-bold text-lg">Startup Launchpad</h4>
              <p className="text-sm text-gray-600">MVP platform built with Next.js + Stripe + Tailwind</p>
            </div>
            <div className="bg-gray-100 p-4 rounded-md">
              <h4 className="font-bold text-lg">Marketing Agency Site</h4>
              <p className="text-sm text-gray-600">Designed & developed full responsive brand website</p>
            </div>
          </div>
        </section>

        {/* Section 4: CTA */}
        <section>
          <h3 className="text-2xl font-semibold mb-4">Let’s Work Together</h3>
          <p className="text-gray-600 mb-6">We’re open to freelance, full builds, or design-only gigs.</p>
          <a
            href="/contact"
            className="inline-block px-6 py-3 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition"
          >
            Get in Touch
          </a>
        </section>
      </div>
    </main>
  )
}
