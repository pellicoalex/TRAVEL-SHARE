import { Link } from "react-router-dom"
import { MapPin, Mail } from "lucide-react"
import { siGithub, siInstagram, siFacebook, siYoutube } from "simple-icons"

const SocialIcon = ({ icon }: { icon: { path: string } }) => (
  <svg
    viewBox="0 0 24 24"
    className="h-5 w-5 fill-current transition hover:scale-110"
  >
    <path d={icon.path} />
  </svg>
)

const Footer = () => {
  return (
    <footer className="mt-12 border-t border-[#F59E0B]/30 bg-[#FFF7ED] transition dark:border-[#F4511E]/30 dark:bg-[#1A0F0B]">
      <div className="mx-auto max-w-6xl px-4 py-10">
        <div className="grid gap-8 md:grid-cols-3">
          {/* LOGO */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <img src="/logo.png" alt="logo" className="h-10" />
              <span className="text-lg font-bold text-[#F4511E] dark:text-[#F7C40F]">
                TravelShare
              </span>
            </div>

            <p className="text-sm text-[#5A342B] dark:text-[#D6BFAF]">
              Condividi le tue esperienze di viaggio e scopri nuovi luoghi
              attraverso i racconti della community.
            </p>
          </div>

          {/* NAV */}
          <div>
            <h3 className="mb-3 font-semibold text-[#3B1F1A] dark:text-white">
              Navigazione
            </h3>

            <ul className="space-y-2 text-sm text-[#5A342B] dark:text-[#D6BFAF]">
              <li>
                <Link
                  to="/"
                  className="transition hover:text-[#F4511E] dark:hover:text-[#F7C40F]"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/dashboard"
                  className="transition hover:text-[#F4511E] dark:hover:text-[#F7C40F]"
                >
                  Dashboard
                </Link>
              </li>
              <li>
                <Link
                  to="/my-posts"
                  className="transition hover:text-[#F4511E] dark:hover:text-[#F7C40F]"
                >
                  I miei post
                </Link>
              </li>
            </ul>
          </div>

          {/* CONTATTI + SOCIAL */}
          <div>
            <h3 className="mb-3 font-semibold text-[#3B1F1A] dark:text-white">
              Contatti
            </h3>

            <ul className="space-y-3 text-sm text-[#5A342B] dark:text-[#D6BFAF]">
              <li className="flex items-center gap-2">
                <Mail size={16} className="text-[#F4511E]" />
                info@travelshare.com
              </li>

              <li className="flex items-center gap-2">
                <MapPin size={16} className="text-[#F97316]" />
                Italia
              </li>
            </ul>

            {/* SOCIAL */}
            <div className="mt-4 flex items-center gap-4 text-[#3B1F1A] dark:text-white">
              <a
                href="#"
                className="transition hover:text-[#F4511E] dark:hover:text-[#F7C40F]"
              >
                <SocialIcon icon={siGithub} />
              </a>

              <a
                href="#"
                className="transition hover:text-[#F4511E] dark:hover:text-[#F7C40F]"
              >
                <SocialIcon icon={siInstagram} />
              </a>

              <a
                href="#"
                className="transition hover:text-[#F4511E] dark:hover:text-[#F7C40F]"
              >
                <SocialIcon icon={siFacebook} />
              </a>

              <a
                href="#"
                className="transition hover:text-[#F4511E] dark:hover:text-[#F7C40F]"
              >
                <SocialIcon icon={siYoutube} />
              </a>
            </div>
          </div>
        </div>

        {/* BOTTOM */}
        <div className="mt-10 border-t border-[#F59E0B]/20 pt-4 text-center text-sm text-[#5A342B] dark:border-[#F4511E]/20 dark:text-[#D6BFAF]">
          © {new Date().getFullYear()} TravelShare — Tutti i diritti riservati
        </div>
      </div>
    </footer>
  )
}

export default Footer
