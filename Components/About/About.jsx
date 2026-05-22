export default function About() {
  return (
    <section
      id="about"
      className="py-24 bg-gray-100"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-14 items-center">
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1200&auto=format&fit=crop"
              alt="Team Working"
              className="rounded-3xl shadow-2xl w-full h-[350px] sm:h-[500px] object-cover"
            />

            <div className="absolute -bottom-6 -right-6 bg-red-700 text-white px-8 py-6 rounded-2xl shadow-xl">
              <h2 className="text-3xl font-bold">10+</h2>
              <p className="text-sm">Years Experience</p>
            </div>
          </div>

          <div>
            <span className="text-red-700 font-semibold uppercase tracking-widest">
              About Us
            </span>

            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mt-4 leading-tight">
              We Build Creative Business Solutions
            </h2>

            <p className="text-gray-600 mt-6 text-lg leading-relaxed">
              We are a professional corporate team dedicated to helping
              businesses grow through creative ideas, modern strategies,
              and innovative digital solutions.
            </p>

            <p className="text-gray-600 mt-4 text-lg leading-relaxed">
              Our experienced team works together to deliver quality,
              trust, and long-term success for every business.
            </p>

            <div className="grid grid-cols-2 gap-5 mt-8">
              <div className="bg-white p-5 rounded-2xl shadow-md">
                <h3 className="text-3xl font-bold text-red-700">
                  250+
                </h3>
                <p className="text-gray-600 mt-2">
                  Successful Projects
                </p>
              </div>

              <div className="bg-white p-5 rounded-2xl shadow-md">
                <h3 className="text-3xl font-bold text-red-700">
                  150+
                </h3>
                <p className="text-gray-600 mt-2">
                  Happy Clients
                </p>
              </div>
            </div>

            <button className="mt-8 bg-red-700 hover:bg-red-600 transition duration-300 text-white px-8 py-4 rounded-lg font-semibold">
              Learn More
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}