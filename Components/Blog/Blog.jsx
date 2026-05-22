export default function Blog() {
  const posts = [
    {
      image:
        "https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=1200&auto=format&fit=crop",
      date: "15 Nov 2016",
      title: "Coffee Lovers",
      text:
        "For coffee lovers, every sip is more than a drink—it’s an experience. Rich aromas, bold flavors, and perfect brews create moments of comfort and energy.",
      link: "https://www.google.com",
    },
    {
      image:
        "https://images.unsplash.com/photo-1559028012-481c04fa702d?q=80&w=1200&auto=format&fit=crop",
      date: "10 Nov 2016",
      title: "Tips for UI Design",
      text:
        "Effective UI design combines clarity, simplicity, and aesthetics. Focus on intuitive navigation, consistent visuals, and user-friendly interactions.",
      link: "https://www.facebook.com",
    },
    {
      image:
        "https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=1200&auto=format&fit=crop",
      date: "07 Nov 2016",
      title: "Beautiful Day",
      text:
        "A beautiful day brings warmth, light, and positivity. It’s a chance to embrace joy and appreciate life’s simple moments.",
      link: "https://www.twitter.com",
    },
  ]

  return (
    <section
      id="blog"
      className="py-24 bg-gray-100"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="text-center mb-16">
          <span className="text-red-700 uppercase tracking-[4px] font-semibold">
            Latest From Blog
          </span>

          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mt-4">
            Get Our Latest News
          </h2>

          <div className="w-24 h-1 bg-red-700 mx-auto mt-5 rounded-full"></div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl shadow-lg overflow-hidden group hover:shadow-2xl transition duration-500"
            >
              <div className="overflow-hidden">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-[240px] object-cover group-hover:scale-110 transition duration-700"
                />
              </div>

              <div className="p-6">
                <time className="text-sm text-red-700 font-semibold">
                  {post.date}
                </time>

                <h3 className="text-2xl font-bold text-gray-900 mt-2">
                  {post.title}
                </h3>

                <p className="text-gray-600 mt-3 leading-relaxed">
                  {post.text}
                </p>

                <a
                  href={post.link}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-block mt-6 bg-red-700 hover:bg-red-600 transition text-white px-6 py-3 rounded-lg font-semibold"
                >
                  Read More
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}