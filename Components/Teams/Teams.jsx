import {
  FaFacebookF,
  FaTwitter,
  FaLinkedinIn,
} from "react-icons/fa"

export default function Teams() {
  const teamMembers = [
    {
      name: "Gabriel Hart",
      role: "CEO",
      image:
        "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=1200&auto=format&fit=crop",
    },
    {
      name: "David Antony",
      role: "Manager",
      image:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=1200&auto=format&fit=crop",
    },
    {
      name: "Nicholas Perry",
      role: "UX Designer",
      image:
        "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=1200&auto=format&fit=crop",
    },
    {
      name: "Sarah Wills",
      role: "Developer",
      image:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1200&auto=format&fit=crop",
    },
    {
      name: "Sophia Pitt",
      role: "Developer",
      image:
        "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?q=80&w=1200&auto=format&fit=crop",
    },
    {
      name: "Taylor Lopez",
      role: "Developer",
      image:
        "https://images.unsplash.com/photo-1504593811423-6dd665756598?q=80&w=1200&auto=format&fit=crop",
    },
    {
      name: "Ryan Giggs",
      role: "Content Writer",
      image:
        "https://images.unsplash.com/photo-1507591064344-4c6ce005b128?q=80&w=1200&auto=format&fit=crop",
    },
    {
      name: "David Smith",
      role: "SEO Expert",
      image:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1200&auto=format&fit=crop",
    },
  ]

  return (
    <section
      id="teams"
      className="py-24 bg-white"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="text-center mb-16">
          <span className="text-red-700 uppercase tracking-[4px] font-semibold">
            Our Teams
          </span>

          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mt-4">
            Some Of Our Experts
          </h2>

          <div className="w-24 h-1 bg-red-700 mx-auto mt-5 rounded-full"></div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamMembers.map((member, index) => (
            <div
              key={index}
              className="bg-gray-100 rounded-3xl overflow-hidden shadow-md hover:shadow-2xl transition duration-500 group"
            >
              <div className="relative overflow-hidden">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-[340px] object-cover group-hover:scale-110 transition duration-700"
                />

                <div className="absolute inset-0 bg-red-700/80 opacity-0 group-hover:opacity-100 transition duration-500 flex items-center justify-center">
                  <div className="flex gap-4">
                    <a
                      href="https://www.facebook.com"
                      target="_blank"
                      rel="noreferrer"
                      className="bg-white p-3 rounded-full text-red-700 hover:scale-110 transition"
                    >
                      <FaFacebookF size={20} />
                    </a>

                    <a
                      href="https://www.twitter.com"
                      target="_blank"
                      rel="noreferrer"
                      className="bg-white p-3 rounded-full text-red-700 hover:scale-110 transition"
                    >
                      <FaTwitter size={20} />
                    </a>

                    <a
                      href="https://www.linkedin.com"
                      target="_blank"
                      rel="noreferrer"
                      className="bg-white p-3 rounded-full text-red-700 hover:scale-110 transition"
                    >
                      <FaLinkedinIn size={20} />
                    </a>
                  </div>
                </div>
              </div>

              <div className="p-6 text-center">
                <h3 className="text-2xl font-bold text-gray-900">
                  {member.name}
                </h3>

                <span className="text-red-700 font-medium block mt-2">
                  {member.role}
                </span>

                <p className="text-gray-600 mt-4 leading-relaxed">
                  A skilled, dedicated team driving innovation,
                  collaboration, and success together.
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}