import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'

export const Route = createFileRoute('/')({
  component: HomePage,
})

function encode(data: Record<string, string>) {
  return Object.entries(data)
    .map(([key, val]) => `${encodeURIComponent(key)}=${encodeURIComponent(val)}`)
    .join('&')
}

function HomePage() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    carModel: '',
    service: '',
    date: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => setFormData({ ...formData, [e.target.name]: e.target.value })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    await fetch('/booking-form.html', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: encode({ 'form-name': 'booking', ...formData }),
    })
    setSubmitted(true)
  }

  return (
    <div className="min-h-screen bg-black text-white font-sans">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-black/90 backdrop-blur border-b border-yellow-500/30">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <span className="text-yellow-400 font-bold text-xl tracking-wide">
            Jyoti Detailing Studio
          </span>
          <div className="hidden md:flex gap-8 text-sm font-medium">
            <a href="#services" className="hover:text-yellow-400 transition-colors">Services</a>
            <a href="#booking" className="text-yellow-400 hover:text-yellow-300 transition-colors">Book Now</a>
            <a href="#contact" className="hover:text-yellow-400 transition-colors">Contact</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section
        className="relative min-h-screen flex items-center justify-center text-center overflow-hidden"
        style={{
          backgroundImage: `linear-gradient(to bottom, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.7) 100%), url('https://images.unsplash.com/photo-1611566026373-c6c8da0ea861?w=1600&q=80')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="px-6 py-32 mt-16">
          <p className="text-yellow-400 uppercase tracking-[0.3em] text-sm font-semibold mb-4">
            Premium Auto Care
          </p>
          <h1 className="text-5xl md:text-7xl font-extrabold leading-tight mb-6">
            Premium Car Detailing
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-10">
            Give your car the shine it deserves
          </p>
          <a
            href="#booking"
            className="inline-block bg-yellow-400 text-black font-bold px-10 py-4 rounded-full text-lg hover:bg-yellow-300 transition-colors shadow-lg shadow-yellow-500/30"
          >
            Book Now
          </a>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 px-6 bg-zinc-950">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-4">Our Services</h2>
          <p className="text-gray-400 text-center mb-14">
            Professional detailing packages for every need
          </p>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: 'Basic Wash',
                description: 'Exterior wash and cleaning',
                price: '₹399',
              },
              {
                name: 'Interior Cleaning',
                description: 'Deep interior vacuum & polish',
                price: '₹799',
              },
              {
                name: 'Full Detailing',
                description: 'Complete car detailing service',
                price: '₹1499',
              },
            ].map((service) => (
              <div
                key={service.name}
                className="bg-zinc-900 border border-yellow-500/20 rounded-2xl p-8 shadow-xl hover:border-yellow-400/50 hover:shadow-yellow-500/10 transition-all"
              >
                <div className="text-yellow-400 text-3xl font-extrabold mb-2">
                  {service.price}
                </div>
                <h3 className="text-xl font-bold mb-3">{service.name}</h3>
                <p className="text-gray-400">{service.description}</p>
                <a
                  href="#booking"
                  className="mt-6 inline-block border border-yellow-400 text-yellow-400 px-5 py-2 rounded-full text-sm font-semibold hover:bg-yellow-400 hover:text-black transition-colors"
                >
                  Book This
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Booking Form Section */}
      <section id="booking" className="py-24 px-6 bg-black">
        <div className="max-w-xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-4">Book a Service</h2>
          <p className="text-gray-400 text-center mb-12">
            Fill in your details and we'll confirm your appointment
          </p>

          {submitted ? (
            <div className="bg-zinc-900 border border-yellow-400/40 rounded-2xl p-10 text-center">
              <div className="text-yellow-400 text-5xl mb-4">✓</div>
              <h3 className="text-2xl font-bold mb-2">Booking Confirmed!</h3>
              <p className="text-gray-400">
                Thank you! We'll contact you shortly to confirm your appointment.
              </p>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="bg-zinc-900 border border-yellow-500/20 rounded-2xl p-8 shadow-2xl flex flex-col gap-5"
            >
              <input type="hidden" name="form-name" value="booking" />

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your full name"
                  className="w-full bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-yellow-400 transition-colors"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">
                  Phone Number
                </label>
                <input
                  type="tel"
                  name="phone"
                  required
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="10-digit mobile number"
                  className="w-full bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-yellow-400 transition-colors"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">
                  Car Model
                </label>
                <input
                  type="text"
                  name="carModel"
                  required
                  value={formData.carModel}
                  onChange={handleChange}
                  placeholder="e.g. Maruti Swift, Hyundai i20"
                  className="w-full bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-yellow-400 transition-colors"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">
                  Select Service
                </label>
                <select
                  name="service"
                  required
                  value={formData.service}
                  onChange={handleChange}
                  className="w-full bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-yellow-400 transition-colors"
                >
                  <option value="" disabled>Choose a service</option>
                  <option value="Basic Wash">Basic Wash – ₹399</option>
                  <option value="Interior Cleaning">Interior Cleaning – ₹799</option>
                  <option value="Full Detailing">Full Detailing – ₹1499</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">
                  Preferred Date
                </label>
                <input
                  type="date"
                  name="date"
                  required
                  value={formData.date}
                  onChange={handleChange}
                  className="w-full bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-yellow-400 transition-colors"
                />
              </div>

              <button
                type="submit"
                className="mt-2 bg-yellow-400 text-black font-bold py-4 rounded-xl text-lg hover:bg-yellow-300 transition-colors shadow-lg shadow-yellow-500/20"
              >
                Confirm Booking
              </button>
            </form>
          )}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 px-6 bg-zinc-950">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-4">Contact Us</h2>
          <p className="text-gray-400 mb-12">We'd love to hear from you</p>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-zinc-900 border border-yellow-500/20 rounded-2xl p-8">
              <div className="text-yellow-400 text-3xl mb-3">📍</div>
              <h3 className="font-bold text-lg mb-2">Location</h3>
              <p className="text-gray-400">Teok, Jorhat<br />Assam, India</p>
            </div>
            <div className="bg-zinc-900 border border-yellow-500/20 rounded-2xl p-8">
              <div className="text-yellow-400 text-3xl mb-3">📞</div>
              <h3 className="font-bold text-lg mb-2">Phone</h3>
              <a
                href="tel:6001362186"
                className="text-yellow-400 hover:text-yellow-300 transition-colors text-lg font-semibold"
              >
                6001362186
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black border-t border-yellow-500/20 py-6 text-center text-gray-500 text-sm">
        © 2026 Jyoti Detailing Studio. All Rights Reserved.
      </footer>
    </div>
  )
}
