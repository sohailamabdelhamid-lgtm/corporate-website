import { useEffect, useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"

export default function Home() {
  const slides = [
    {
      image:
        "https://images.unsplash.com/photo-1497366754035-f200968a6e72?q=80&w=1920&auto=format&fit=crop",
      title: "The Perfect Design For Your Website",
      description:
        "The perfect design for your website blends creativity, functionality, and user experience. It captures your brand identity and creates a professional experience for visitors.",
    },
    {
      image:
        "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1920&auto=format&fit=crop",
      title: "Start Your Future Financial Plan",
      description:
        "Build a strong future with smart planning and clear strategies. Create opportunities, grow confidently, and achieve success with the right business solutions.",
    },
    {
      image:
        "https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=1920&auto=format&fit=crop",
      title: "Enjoy The Difference",
      description:
        "Experience quality, innovation, and trust in every step. We help businesses grow through modern ideas and outstanding digital solutions.",
    },
  ]

  const [currentSlide, setCurrentSlide] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) =>
        prev === slides.length - 1 ? 0 : prev + 1
      )
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  const prevSlide = () => {
    setCurrentSlide((prev) =>
      prev === 0 ? slides.length - 1 : prev - 1
    )
  }

  const nextSlide = () => {
    setCurrentSlide((prev) =>
      prev === slides.length - 1 ? 0 : prev + 1
    )
  }

  return (
    <section
      id="home"
      className="relative h-screen overflow-hidden"
    >
      <div className="relative h-full w-full">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              currentSlide === index
                ? "opacity-100 z-10"
                : "opacity-0 z-0"
            }`}
          >
            <img
              src={slide.image}
              alt={slide.title}
              className="w-full h-full object-cover"
            />

            <div className="absolute inset-0 bg-black/60" />

            <div className="absolute inset-0 flex items-center justify-center px-6">
              <div className="text-center text-white max-w-4xl">
                <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold mb-6 leading-tight">
                  {slide.title}
                </h1>

                <p className="text-sm sm:text-lg lg:text-xl text-gray-200 mb-8 leading-relaxed">
                  {slide.description}
                </p>

                <button className="bg-red-700 hover:bg-red-600 transition duration-300 px-8 py-4 rounded-md text-lg font-semibold">
                  Learn More
                </button>
              </div>
            </div>
          </div>
        ))}

        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-20 bg-white/20 backdrop-blur-md hover:bg-red-700 transition p-3 rounded-full text-white"
        >
          <ChevronLeft size={28} />
        </button>

        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-20 bg-white/20 backdrop-blur-md hover:bg-red-700 transition p-3 rounded-full text-white"
        >
          <ChevronRight size={28} />
        </button>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3 z-20">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`h-3 rounded-full transition-all ${
                currentSlide === index
                  ? "bg-red-700 w-10"
                  : "bg-white w-3"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}