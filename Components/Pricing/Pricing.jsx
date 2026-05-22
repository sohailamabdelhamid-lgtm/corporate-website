export default function Pricing() {
  const plans = [
    {
      title: "Basic",
      price: "£49",
      features: [
        "Wireframing",
        "Visual Design",
        "5 pages",
        "Free Hosting",
        "Support & Assistance",
      ],
      link: "https://www.google.com",
      popular: false,
    },
    {
      title: "Premium",
      price: "£149",
      features: [
        "Wireframing",
        "Visual Design",
        "15 pages",
        "Free Hosting",
        "Support & Assistance",
      ],
      link: "https://www.facebook.com",
      popular: true,
    },
    {
      title: "Ultimate",
      price: "£349",
      features: [
        "Wireframing",
        "Visual Design",
        "Unlimited pages",
        "Free Hosting",
        "Support & Assistance",
      ],
      link: "https://www.twitter.com",
      popular: false,
    },
  ]

  return (
    <section
      id="pricing"
      className="py-24 bg-white"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="text-center mb-16">
          <span className="text-red-700 uppercase tracking-[4px] font-semibold">
            Pricing & Plans
          </span>

          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mt-4">
            Check Our Pricing & Plans
          </h2>

          <div className="w-24 h-1 bg-red-700 mx-auto mt-5 rounded-full"></div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`rounded-3xl shadow-lg transition duration-500 overflow-hidden border ${
                plan.popular
                  ? "border-red-700 scale-105"
                  : "border-gray-200 hover:border-red-700"
              }`}
            >
              <div
                className={`text-center py-10 ${
                  plan.popular ? "bg-red-700 text-white" : "bg-gray-100"
                }`}
              >
                <h3 className="text-3xl font-bold">
                  {plan.title}
                </h3>

                <span className="text-2xl font-semibold mt-2 block">
                  {plan.price}
                </span>
              </div>

              <div className="p-8">
                <ul className="space-y-4">
                  {plan.features.map((feature, i) => (
                    <li
                      key={i}
                      className="text-gray-600 border-b pb-2"
                    >
                      {feature}
                    </li>
                  ))}
                </ul>

                <a
                  href={plan.link}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-8 block text-center bg-red-700 hover:bg-red-600 transition text-white py-3 rounded-lg font-semibold"
                >
                  Order Now
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}