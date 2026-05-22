import {
  Monitor,
  Palette,
  Search,
  MonitorSmartphone,
  Trophy,
  Headphones,
} from "lucide-react"

export default function Services() {
  const services = [
    {
      icon: <Monitor size={45} />,
      title: "Responsive Design",
      description:
        "Responsive design ensures your website looks great and functions seamlessly on any device. It adapts to screens of all sizes, delivering accessibility, usability, and an engaging user experience.",
    },
    {
      icon: <Palette size={45} />,
      title: "Creative Design",
      description:
        "Creative design transforms ideas into visually striking experiences. It blends innovation, aesthetics, and strategy to capture attention, express identity, and deliver messages that inspire and connect effectively.",
    },
    {
      icon: <Search size={45} />,
      title: "SEO Optimized",
      description:
        "SEO optimized design boosts your website visibility, driving more traffic and engagement. It enhances search rankings, ensures faster performance, and helps your business reach the right audience effectively.",
    },
    {
      icon: <MonitorSmartphone size={45} />,
      title: "Retina Ready",
      description:
        "Retina ready design delivers crisp, high-resolution visuals on modern devices. It enhances clarity, sharpness, and detail, ensuring your website looks stunning and professional on every screen.",
    },
    {
      icon: <Trophy size={45} />,
      title: "Browser Compatibility",
      description:
        "Browser compatibility ensures your website works seamlessly across all major browsers. It guarantees consistent performance, design, and functionality for every visitor.",
    },
    {
      icon: <Headphones size={45} />,
      title: "Customer Support",
      description:
        "Customer support provides timely, helpful assistance to ensure satisfaction and trust. Our dedicated team resolves issues and creates a reliable experience.",
    },
  ]

  return (
    <section
      id="services"
      className="py-24 bg-white"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="text-center mb-16">
          <span className="text-red-700 uppercase tracking-[4px] font-semibold">
            Our Services
          </span>

          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mt-4">
            Services We Provide
          </h2>

          <div className="w-24 h-1 bg-red-700 mx-auto mt-5 rounded-full"></div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="group bg-gray-100 hover:bg-red-700 transition duration-500 rounded-3xl p-8 shadow-md hover:shadow-2xl text-center"
            >
              <div className="flex justify-center text-red-700 group-hover:text-white transition duration-500 mb-6">
                {service.icon}
              </div>

              <h3 className="text-2xl font-bold text-gray-900 group-hover:text-white transition duration-500 mb-4">
                {service.title}
              </h3>

              <p className="text-gray-600 group-hover:text-gray-200 transition duration-500 leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}