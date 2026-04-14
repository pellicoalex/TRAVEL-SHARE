import {
  SiFacebook,
  SiInstagram,
  SiYoutube,
  SiX,
} from "@icons-pack/react-simple-icons"
import { Separator } from "@/components/ui/separator"
import InkLogo from "@/assets/svg/ink-logo"
import { Link } from "react-router"
import type { NavigationSection } from "../menu-navigation"

type FooterProps = {
  navigationData: NavigationSection[]
}

const Footer = (props: FooterProps) => {
  const { navigationData } = props
  return (
    <footer>
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-4 max-md:flex-col sm:px-6 sm:py-6 md:gap-6 md:py-8">
        <Link to="/">
          <div className="flex w-32 items-center gap-3">
            <InkLogo />
          </div>
        </Link>

        <div className="flex items-center gap-5 whitespace-nowrap">
          {navigationData.map((navigationItem) => (
            <Link
              to={navigationItem.href || "#"}
              className="opacity-80 transition-opacity duration-300 hover:opacity-100"
            >
              {navigationItem.title}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <a href="#" target="_blank">
            <SiFacebook className="size-5" />
          </a>
          <a href="#" target="_blank">
            <SiInstagram className="size-5" />
          </a>
          <a href="#" target="_blank">
            <SiX className="size-5" />
          </a>
          <a href="#" target="_blank">
            <SiYoutube className="size-5" />
          </a>
        </div>
      </div>

      <Separator />

      <div className="mx-auto flex max-w-7xl justify-center px-4 py-8 sm:px-6">
        <p className="text-center font-medium text-balance">
          {`©${new Date().getFullYear()}`}{" "}
          <a href="#" className="hover:underline">
            shadcn/studio
          </a>
          , Made with ❤️ for better web.
        </p>
      </div>
    </footer>
  )
}

export default Footer
