type PaginationProps = {
  currentPage: number
  lastPage: number
  onPageChange: (page: number) => void
}

const Pagination = ({
  currentPage,
  lastPage,
  onPageChange,
}: PaginationProps) => {
  if (lastPage <= 1) return null

  return (
    <div className="mt-8 flex items-center justify-center gap-4">
      {/* PREV */}
      <button
        className="rounded-lg border border-[#F59E0B]/30 bg-white px-4 py-2 text-[#3B1F1A] transition hover:bg-[#F59E0B]/20 disabled:cursor-not-allowed disabled:opacity-40 dark:border-[#F4511E]/30 dark:bg-[#2A1B15] dark:text-[#EADFD6] dark:hover:bg-[#F4511E]/20"
        disabled={currentPage === 1}
        onClick={() => onPageChange(currentPage - 1)}
      >
        Indietro
      </button>

      {/* INFO */}
      <span className="rounded-lg bg-[#F4511E]/10 px-4 py-2 text-sm font-semibold text-[#F4511E] dark:bg-[#F4511E]/20 dark:text-[#FFD2C2]">
        Pagina {currentPage} di {lastPage}
      </span>

      {/* NEXT */}
      <button
        className="rounded-lg bg-[#F4511E] px-4 py-2 text-white transition hover:bg-[#F97316] disabled:cursor-not-allowed disabled:opacity-40 dark:bg-[#F4511E] dark:hover:bg-[#FF6A2A]"
        disabled={currentPage === lastPage}
        onClick={() => onPageChange(currentPage + 1)}
      >
        Avanti
      </button>
    </div>
  )
}

export default Pagination
