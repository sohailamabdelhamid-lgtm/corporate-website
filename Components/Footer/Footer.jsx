import { FaFacebookF, FaTwitter, FaLinkedinIn } from "react-icons/fa"
import { ArrowUp } from "lucide-react"

export default function Footer() {
  const goTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <footer className="bg-gray-900 text-white py-10">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-gray-300 text-center md:text-left">
            © 2022 Corporate. All Rights Reserved.
          </div>

          <div className="flex gap-4">
            <a
              href="https://www.facebook.com"
              target="_blank"
              rel="noreferrer"
              className="bg-white text-gray-900 p-3 rounded-full hover:bg-red-700 hover:text-white transition"
            >
              <FaFacebookF size={18} />
            </a>

            <a
              href="https://www.twitter.com"
              target="_blank"
              rel="noreferrer"
              className="bg-white text-gray-900 p-3 rounded-full hover:bg-red-700 hover:text-white transition"
            >
              <FaTwitter size={18} />
            </a>

            <a
              href="https://www.linkedin.com"
              target="_blank"
              rel="noreferrer"
              className="bg-white text-gray-900 p-3 rounded-full hover:bg-red-700 hover:text-white transition"
            >
              <FaLinkedinIn size={18} />
            </a>
          </div>

          <button
            onClick={goTop}
            className="bg-red-700 hover:bg-red-600 transition p-3 rounded-full"
          >
            <ArrowUp size={18} />
          </button>
        </div>
      </div>
    </footer>
  )
}