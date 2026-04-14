import Navbar from "@/components/ui/Navbar"
import Footer from "@/components/ui/Footer"
import type { ReactNode } from "react"

const MainLayout = ({ children }: { children: ReactNode }) => {
  return (
    <div className="flex min-h-screen flex-col bg-[#FFF7ED] transition dark:bg-[#1A0F0B]">
      <Navbar />

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 text-[#3B1F1A] dark:text-[#EADFD6]">
        {children}
      </main>

      <Footer />
    </div>
  )
}

export default MainLayout
