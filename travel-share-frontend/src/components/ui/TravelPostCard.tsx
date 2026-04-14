import { Link } from "react-router-dom"
import type { TravelPost } from "@/features/travel-posts/travel-posts.type"
import type { User } from "@/features/users/users.type"
import {
  CalendarDays,
  Heart,
  MapPin,
  MessageCircle,
  UserRound,
  Image as ImageIcon,
} from "lucide-react"
import { formatDate } from "@/lib/format"
import ReactCountryFlag from "react-country-flag"
import { getCountryCode } from "@/lib/flags"

type TravelPostCardProps = {
  post: TravelPost<{ user?: User }>
}

const TravelPostCard = ({ post }: TravelPostCardProps) => {
  const authorName: string =
    `${post.user?.first_name ?? ""} ${post.user?.last_name ?? ""}`.trim() ||
    "Utente"

  const countryCode = getCountryCode(post.country)

  return (
    <article className="group overflow-hidden rounded-2xl border border-[#F59E0B]/20 bg-white shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-xl dark:border-[#F4511E]/20 dark:bg-[#1F1410] dark:shadow-none">
      <div className="relative h-52 w-full overflow-hidden bg-[#F59E0B]/10 dark:bg-[#F4511E]/10">
        {/* FLAG */}
        <div className="absolute top-3 left-3 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-[#F59E0B]/30 bg-white shadow-md backdrop-blur dark:border-[#F4511E]/30 dark:bg-[#1A0F0B]/90">
          {countryCode ? (
            <ReactCountryFlag
              countryCode={countryCode}
              svg
              style={{
                width: "20px",
                height: "20px",
              }}
            />
          ) : (
            <MapPin size={16} />
          )}
        </div>

        {/* IMAGE */}
        {post.image_url ? (
          <img
            src={`http://localhost:8000${post.image_url}`}
            alt={post.title}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-[#F4511E] dark:text-[#F7C40F]">
            <ImageIcon size={56} />
          </div>
        )}
      </div>

      <div className="space-y-4 p-5">
        <h2 className="text-xl font-bold text-[#3B1F1A] dark:text-[#F7C40F]">
          {post.title}
        </h2>

        <p className="flex items-center gap-2 text-sm text-[#5A342B] dark:text-[#D6BFAF]">
          <MapPin size={16} className="text-[#F97316] dark:text-[#F7C40F]" />
          <span>
            {post.location}, {post.country}
          </span>
        </p>

        <p className="line-clamp-3 text-sm leading-relaxed text-[#5A342B] dark:text-[#EADFD6]">
          {post.description}
        </p>

        <div className="flex flex-wrap items-center gap-4 border-t border-[#F59E0B]/15 pt-2 text-xs text-[#5A342B] dark:border-[#F4511E]/15 dark:text-[#D6BFAF]">
          <span className="flex items-center gap-1">
            <UserRound
              size={14}
              className="text-[#F4511E] dark:text-[#F7C40F]"
            />
            {authorName}
          </span>

          <span className="flex items-center gap-1">
            <Heart size={14} className="text-[#F4511E] dark:text-[#FF8A65]" />
            {post.likes_count ?? 0}
          </span>

          <span className="flex items-center gap-1">
            <MessageCircle
              size={14}
              className="text-[#F59E0B] dark:text-[#F7C40F]"
            />
            {post.comments_count ?? 0}
          </span>

          <span className="flex items-center gap-1">
            <CalendarDays
              size={14}
              className="text-[#F97316] dark:text-[#F7C40F]"
            />
            {formatDate(post.created_at)}
          </span>
        </div>

        <Link
          to={`/posts/${post.id}`}
          className="inline-block rounded-lg bg-[#F4511E] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#F97316] dark:bg-[#F4511E] dark:hover:bg-[#FF6A2A]"
        >
          Leggi di più
        </Link>
      </div>
    </article>
  )
}

export default TravelPostCard
