import { useState } from "react"
import { Menu, X } from "lucide-react"
import { Link } from "react-scroll"

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  const navLinks = [
    "home",
    "about",
    "services",
    "works",
    "teams",
    "testimonials",
    "pricing",
    "blog",
    "contact",
  ]

  return (
    <nav className="fixed top-0 left-0 w-full bg-white shadow-md z-50">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex items-center justify-between h-20">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-red-700 hover:text-red-500 transition duration-300 cursor-pointer">
            Corporate
          </h1>

          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link}
                to={link}
                smooth={true}
                duration={500}
                offset={-80}
                className="cursor-pointer text-gray-600 hover:text-red-700 transition duration-300 font-medium text-sm xl:text-base relative group"
              >
                {link.charAt(0).toUpperCase() + link.slice(1)}

                <span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-red-700 transition-all duration-300 group-hover:w-full"></span>
              </Link>
            ))}
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 rounded-md text-red-700 hover:text-red-500 transition"
          >
            {isOpen ? <X size={30} /> : <Menu size={30} />}
          </button>
        </div>
      </div>

      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 bg-white shadow-md ${
          isOpen ? "max-h-[500px] py-4" : "max-h-0"
        }`}
      >
        <div className="flex flex-col px-5">
          {navLinks.map((link) => (
            <Link
              key={link}
              to={link}
              smooth={true}
              duration={500}
              offset={-80}
              onClick={() => setIsOpen(false)}
              className="cursor-pointer py-3 border-b border-gray-200 text-gray-600 hover:text-red-700 transition font-medium"
            >
              {link.charAt(0).toUpperCase() + link.slice(1)}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  )
}