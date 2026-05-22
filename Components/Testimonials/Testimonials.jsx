import { useEffect, useState } from "react"

export default function Testimonials() {
  const testimonials = [
    {
      text: "Corporate transformed our online presence with their innovative solutions. Their team is professional, responsive, and truly cares about delivering results. Highly recommended!",
      name: "John Wills",
      role: "Manager",
    },
    {
      text: "Working with Corporate was seamless. They understood our vision and exceeded expectations with their creativity and expertise. Our business has never looked better online.",
      name: "Jasmine Perry",
      role: "Accountant",
    },
    {
      text: "The support and guidance from Corporate have been outstanding. Their attention to detail and commitment to excellence made a real difference for our company.",
      name: "Rocky Johnson",
      role: "CEO",
    },
  ]

  const [currentSlide, setCurrentSlide] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) =>
        prev === testimonials.length - 1 ? 0 : prev + 1
      )
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  return (
    <section
      id="testimonials"
      className="py-24 bg-gray-100"
    >
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-red-700 uppercase tracking-[4px] font-semibold">
            Client Testimonials
          </span>

          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mt-4">
            What Client Says About Us
          </h2>

          <div className="w-24 h-1 bg-red-700 mx-auto mt-5 rounded-full"></div>
        </div>

        <div className="relative bg-white shadow-2xl rounded-[40px] p-8 sm:p-14 overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-2 bg-red-700"></div>

          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className={`transition-all duration-700 ${
                currentSlide === index
                  ? "opacity-100 block"
                  : "opacity-0 hidden"
              }`}
            >
              <blockquote className="text-center">
                <p className="text-lg sm:text-2xl text-gray-600 leading-relaxed italic">
                  "{testimonial.text}"
                </p>

                <div className="mt-10">
                  <h3 className="text-2xl font-bold text-gray-900">
                    {testimonial.name}
                  </h3>

                  <span className="text-red-700 font-medium">
                    {testimonial.role}
                  </span>
                </div>
              </blockquote>
            </div>
          ))}

          <div className="flex justify-center mt-10 gap-3">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`transition-all duration-300 rounded-full ${
                  currentSlide === index
                    ? "bg-red-700 w-10 h-3"
                    : "bg-gray-300 w-3 h-3 hover:bg-red-400"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}