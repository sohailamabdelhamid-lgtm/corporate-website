import { useState } from "react"
import { Mail, Phone, MapPin } from "lucide-react"

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  })

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setForm({
      name: "",
      email: "",
      phone: "",
      message: "",
    })
  }

  return (
    <section id="contact" className="py-24 bg-gray-100">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="text-center mb-16">
          <span className="text-red-700 uppercase tracking-[4px] font-semibold">
            Contact Us
          </span>

          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mt-4">
            Get Connected With Us
          </h2>

          <div className="w-24 h-1 bg-red-700 mx-auto mt-5 rounded-full"></div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-white shadow-2xl rounded-3xl p-8"
        >
          <div className="grid sm:grid-cols-3 gap-6">
            <input
              type="text"
              name="name"
              placeholder="Enter your full name"
              value={form.name}
              onChange={handleChange}
              className="border border-gray-200 rounded-xl p-4 outline-none focus:border-red-700"
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Enter your email address"
              value={form.email}
              onChange={handleChange}
              className="border border-gray-200 rounded-xl p-4 outline-none focus:border-red-700"
              required
            />

            <input
              type="tel"
              name="phone"
              placeholder="Enter your contact number"
              value={form.phone}
              onChange={handleChange}
              className="border border-gray-200 rounded-xl p-4 outline-none focus:border-red-700"
              required
            />
          </div>

          <textarea
            name="message"
            placeholder="Enter your contact message"
            value={form.message}
            onChange={handleChange}
            rows="6"
            className="w-full mt-6 border border-gray-200 rounded-xl p-4 outline-none focus:border-red-700"
            required
          />

          <div className="text-center mt-8">
            <button
              type="submit"
              className="bg-red-700 hover:bg-red-600 transition text-white px-10 py-4 rounded-xl font-semibold"
            >
              Submit
            </button>
          </div>
        </form>
      </div>

      <div className="mt-20 rounded-2xl overflow-hidden shadow-2xl">
        <iframe
          title="map"
          className="w-full h-[400px]"
          loading="lazy"
          src="https://www.google.com/maps?q=Cairo,Egypt&output=embed"
        />
      </div>

      <div className="bg-white py-12">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid sm:grid-cols-3 gap-8 text-center">
            <div className="flex flex-col items-center gap-3">
              <Mail className="text-red-700" size={30} />
              <p className="text-gray-700">hello@domain.com</p>
            </div>

            <div className="flex flex-col items-center gap-3">
              <Phone className="text-red-700" size={30} />
              <p className="text-gray-700">000-000-0000</p>
            </div>

            <div className="flex flex-col items-center gap-3">
              <MapPin className="text-red-700" size={30} />
              <p className="text-gray-700">Cairo, Egypt</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}