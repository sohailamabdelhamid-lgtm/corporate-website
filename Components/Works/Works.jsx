import { Swiper, SwiperSlide } from "swiper/react"
import { Navigation, Pagination, Autoplay } from "swiper/modules"
import "swiper/css"
import "swiper/css/navigation"
import "swiper/css/pagination"

export default function Works() {
  const works = [
    {
      image:
        "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1200&auto=format&fit=crop",
      title: "Lonely Path",
      category: "Web Design",
    },
    {
      image:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1200&auto=format&fit=crop",
      title: "Photographer Girl",
      category: "Branding",
    },
    {
      image:
        "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?q=80&w=1200&auto=format&fit=crop",
      title: "The Difference",
      category: "Web Design",
    },
    {
      image:
        "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1200&auto=format&fit=crop",
      title: "Nature Patterns",
      category: "Branding",
    },
    {
      image:
        "https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=1200&auto=format&fit=crop",
      title: "Creative Team",
      category: "Photography",
    },
    {
      image:
        "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1200&auto=format&fit=crop",
      title: "Winter Sonata",
      category: "Web Design",
    },
    {
      image:
        "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1200&auto=format&fit=crop",
      title: "Business Growth",
      category: "Branding",
    },
    {
      image:
        "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1200&auto=format&fit=crop",
      title: "Appreciation",
      category: "Photography",
    },
    {
      image:
        "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1200&auto=format&fit=crop",
      title: "Happy Days",
      category: "Web Design",
    },
  ]

  return (
    <section
      id="works"
      className="py-24 bg-gray-100"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="text-center mb-16">
          <span className="text-red-700 uppercase tracking-[4px] font-semibold">
            Our Works
          </span>

          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mt-4">
            Our Awesome Works
          </h2>

          <div className="w-24 h-1 bg-red-700 mx-auto mt-5 rounded-full"></div>
        </div>

        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          navigation
          pagination={{ clickable: true }}
          autoplay={{
            delay: 3000,
            disableOnInteraction: false,
          }}
          spaceBetween={25}
          loop={true}
          breakpoints={{
            0: {
              slidesPerView: 1,
            },
            640: {
              slidesPerView: 2,
            },
            1024: {
              slidesPerView: 3,
            },
          }}
        >
          {works.map((work, index) => (
            <SwiperSlide key={index}>
              <a
                href="https://www.google.com"
                target="_blank"
                rel="noreferrer"
                className="group relative overflow-hidden rounded-3xl shadow-lg block"
              >
                <img
                  src={work.image}
                  alt={work.title}
                  className="w-full h-[320px] object-cover group-hover:scale-110 transition duration-700"
                />

                <div className="absolute inset-0 bg-black/50 group-hover:bg-red-700/80 transition duration-500"></div>

                <div className="absolute bottom-0 left-0 right-0 text-center text-white p-8 translate-y-8 group-hover:translate-y-0 transition duration-500">
                  <h3 className="text-2xl font-bold">
                    {work.title}
                  </h3>

                  <p className="text-gray-200 mt-2">
                    {work.category}
                  </p>
                </div>
              </a>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  )
}