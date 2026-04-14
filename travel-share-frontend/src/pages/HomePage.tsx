import { useEffect, useState } from "react"
import { TravelPostsService } from "@/features/travel-posts/travel-posts.service"
import type {
  TravelPost,
  TravelPostsListResponse,
} from "@/features/travel-posts/travel-posts.type"
import Pagination from "@/components/ui/Pagination"
import Loader from "@/components/ui/Loader"
import TravelPostCard from "@/components/ui/TravelPostCard"
import { MapPin, Search, SlidersHorizontal } from "lucide-react"
import ReactCountryFlag from "react-country-flag"

const countryOptions = [
  { code: "IT", name: "Italia" },
  { code: "FR", name: "Francia" },
  { code: "ES", name: "Spagna" },
  { code: "DE", name: "Germania" },
  { code: "PT", name: "Portogallo" },
  { code: "BR", name: "Brasile" },
  { code: "JP", name: "Giappone" },
  { code: "US", name: "Stati Uniti" },
  { code: "GB", name: "Inghilterra" },
  { code: "SG", name: "Singapore" },
]

const HomePage = () => {
  const [posts, setPosts] = useState<TravelPost[]>([])
  const [meta, setMeta] = useState<TravelPostsListResponse["meta"] | null>(null)
  const [page, setPage] = useState(1)
  const [search, setSearch] = useState("")
  const [sort, setSort] = useState("")
  const [country, setCountry] = useState("")
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadPosts = async () => {
      try {
        setLoading(true)

        const response = await TravelPostsService.list({
          page,
          search,
          sort,
          country,
        })

        setPosts(response.data)
        setMeta(response.meta)
      } finally {
        setLoading(false)
      }
    }

    void loadPosts()
  }, [page, search, sort, country])

  return (
    <div className="space-y-10 text-[#3B1F1A] dark:text-[#EADFD6]">
      <section className="rounded-3xl bg-gradient-to-r from-[#F4511E] to-[#F97316] p-8 text-white shadow-lg">
        <h1 className="text-3xl font-bold">
          Condividi le tue esperienze di viaggio
        </h1>
        <p className="mt-3 max-w-2xl text-sm text-white/90">
          Esplora diari di viaggio, commenta i racconti degli altri utenti e
          salva i tuoi ricordi più belli.
        </p>
      </section>

      <section className="grid gap-4 rounded-2xl border border-[#F59E0B]/20 bg-white p-5 shadow-sm md:grid-cols-4 dark:border-[#F4511E]/20 dark:bg-[#1F1410]">
        <div className="relative">
          <Search
            size={16}
            className="absolute top-1/2 left-3 -translate-y-1/2 text-[#F97316]"
          />
          <input
            type="text"
            placeholder="Cerca per titolo o località"
            value={search}
            onChange={(e) => {
              setPage(1)
              setSearch(e.target.value)
            }}
            className="w-full rounded-lg border border-[#F59E0B]/30 bg-white px-10 py-3 text-[#3B1F1A] transition outline-none focus:border-[#F4511E] focus:ring-2 focus:ring-[#F4511E]/20 dark:border-[#F4511E]/30 dark:bg-[#2A1B15] dark:text-white dark:placeholder:text-[#C2AFA3]"
          />
        </div>

        <div className="relative">
          <SlidersHorizontal
            size={16}
            className="absolute top-1/2 left-3 -translate-y-1/2 text-[#F59E0B]"
          />
          <select
            value={sort}
            onChange={(e) => {
              setPage(1)
              setSort(e.target.value)
            }}
            className="w-full rounded-lg border border-[#F59E0B]/30 bg-white px-10 py-3 text-[#3B1F1A] transition outline-none focus:border-[#F4511E] focus:ring-2 focus:ring-[#F4511E]/20 dark:border-[#F4511E]/30 dark:bg-[#2A1B15] dark:text-white"
          >
            <option value="">Più recenti</option>
            <option value="most_liked">Più apprezzati</option>
          </select>
        </div>

        <div className="relative">
          <MapPin
            size={16}
            className="absolute top-1/2 left-3 -translate-y-1/2 text-[#F4511E]"
          />
          <select
            value={country}
            onChange={(e) => {
              setPage(1)
              setCountry(e.target.value)
            }}
            className="w-full rounded-lg border border-[#F59E0B]/30 bg-white px-10 py-3 text-[#3B1F1A] transition outline-none focus:border-[#F4511E] focus:ring-2 focus:ring-[#F4511E]/20 dark:border-[#F4511E]/30 dark:bg-[#2A1B15] dark:text-white"
          >
            <option value="">Tutte le nazionalità</option>
            {countryOptions.map((item) => (
              <option key={item.code} value={item.name}>
                {item.name}
              </option>
            ))}
          </select>
        </div>

        <button
          onClick={() => {
            setSearch("")
            setSort("")
            setCountry("")
            setPage(1)
          }}
          className="rounded-lg bg-[#F59E0B]/20 px-4 py-3 font-medium text-[#3B1F1A] transition hover:bg-[#F59E0B]/30 dark:bg-[#F4511E]/20 dark:text-white dark:hover:bg-[#F4511E]/30"
        >
          Reset filtri
        </button>
      </section>

      {country && (
        <div className="flex items-center gap-2 text-sm font-medium text-[#5A342B] dark:text-[#D6BFAF]">
          {countryOptions.find((item) => item.name === country)?.code ? (
            <ReactCountryFlag
              countryCode={
                countryOptions.find((item) => item.name === country)!.code
              }
              svg
              style={{ width: "18px", height: "18px" }}
            />
          ) : null}
          <span>Filtro attivo: {country}</span>
        </div>
      )}

      {loading ? (
        <Loader />
      ) : (
        <>
          <section className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {posts.map((post) => (
              <TravelPostCard key={post.id} post={post} />
            ))}
          </section>

          {meta && (
            <Pagination
              currentPage={meta.current_page}
              lastPage={meta.last_page}
              onPageChange={setPage}
            />
          )}
        </>
      )}
    </div>
  )
}

export default HomePage
