import { Link, NavLink, useNavigate } from "react-router-dom"
import { useAuth } from "@/context/auth-context"
import { useEffect, useRef, useState } from "react"
import {
  ChartColumn,
  FilePlus2,
  House,
  LogIn,
  LogOut,
  ScrollText,
  UserPlus,
  UserRound,
} from "lucide-react"
import { AnimatedThemeToggler } from "./animated-theme-toggler"

const Navbar = () => {
  const { user, isAuthenticated, logout } = useAuth()
  const navigate = useNavigate()

  const [open, setOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  const handleLogout = async () => {
    setOpen(false)
    await logout()
    navigate("/login")
  }

  const initials =
    `${user?.first_name?.charAt(0) ?? ""}${user?.last_name?.charAt(0) ?? ""}`.toUpperCase() ||
    "U"

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setOpen(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `flex items-center gap-2 rounded-lg px-3 py-2 transition ${
      isActive
        ? "bg-[#F4511E]/10 text-[#F4511E]"
        : "text-[#3B1F1A] hover:bg-[#F59E0B]/20 hover:text-[#F4511E] dark:text-white dark:hover:bg-[#F4511E]/20 dark:hover:text-[#F7C40F]"
    }`

  return (
    <header className="border-b border-[#F59E0B]/30 bg-white shadow-sm dark:bg-[#1A0F0B]">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-4">
        <Link to="/" className="flex items-center gap-2">
          <img src="/logo.png" alt="TravelShare Logo" className="h-10 w-auto" />
          <span className="text-xl font-bold text-[#F4511E] dark:text-[#F7C40F]">
            TravelShare
          </span>
        </Link>

        <nav className="flex flex-wrap items-center gap-2 text-sm font-medium">
          <NavLink to="/" className={navLinkClass}>
            <House size={16} />
            Home
          </NavLink>

          <NavLink to="/dashboard" className={navLinkClass}>
            <ChartColumn size={16} />
            Dashboard
          </NavLink>

          {isAuthenticated ? (
            <>
              <NavLink to="/posts/create" className={navLinkClass}>
                <FilePlus2 size={16} />
                Nuovo post
              </NavLink>

              <NavLink to="/my-posts" className={navLinkClass}>
                <ScrollText size={16} />I miei post
              </NavLink>

              <div className="relative" ref={dropdownRef}>
                <button
                  onClick={() => setOpen((prev) => !prev)}
                  className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#F59E0B]/40 bg-[#F4511E]/10 text-sm font-bold text-[#F4511E] transition hover:scale-105 dark:border-[#F7C40F]/30 dark:bg-[#F4511E]/20 dark:text-[#F7C40F]"
                  title={`${user?.first_name ?? ""} ${user?.last_name ?? ""}`.trim()}
                >
                  {initials}
                </button>

                {open && (
                  <div className="absolute right-0 z-50 mt-2 w-64 overflow-hidden rounded-xl border border-[#F59E0B]/30 bg-white shadow-lg dark:border-[#F4511E]/20 dark:bg-[#1F1410]">
                    <div className="border-b border-[#F59E0B]/20 px-4 py-3">
                      <p className="text-sm font-semibold text-[#3B1F1A] dark:text-white">
                        {user?.first_name} {user?.last_name}
                      </p>
                      <p className="text-xs text-[#5A342B] dark:text-gray-400">
                        {user?.email}
                      </p>
                    </div>

                    <div className="flex flex-col text-sm">
                      <button
                        onClick={() => {
                          navigate(`/users/${user?.id}`)
                          setOpen(false)
                        }}
                        className="flex items-center gap-2 px-4 py-2 text-left text-[#3B1F1A] transition hover:bg-[#F59E0B]/20 dark:text-white dark:hover:bg-[#F4511E]/20"
                      >
                        <UserRound size={16} />
                        Profilo
                      </button>

                      <button
                        onClick={handleLogout}
                        className="flex items-center gap-2 px-4 py-2 text-left text-red-500 transition hover:bg-red-100 dark:hover:bg-red-500/20"
                      >
                        <LogOut size={16} />
                        Logout
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </>
          ) : (
            <>
              <NavLink to="/login" className={navLinkClass}>
                <LogIn size={16} />
                Login
              </NavLink>

              <NavLink to="/register" className={navLinkClass}>
                <UserPlus size={16} />
                Registrati
              </NavLink>
            </>
          )}

          <AnimatedThemeToggler />
        </nav>
      </div>
    </header>
  )
}

export default Navbar
