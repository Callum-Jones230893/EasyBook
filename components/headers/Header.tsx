export const Header = () => {
  return (
    <header className="w-full border-b border-zinc-200/80 shadow-2xs">
      <div className="grid w-full grid-cols-2 uppercase font-extrabold tracking-widest">
        <div className="flex items-center justify-end bg-[#1C2F46] py-5 pr-3 md:pr-5">
          <span className="text-2xl text-zinc-50 sm:text-3xl">
            Easy
          </span>
        </div>
        <div className="flex items-center justify-between bg-[#1C2F46] md:bg-zinc-50 py-5 pl-3 pr-4 sm:pl-5 md:pr-8">
          <span className="text-2xl text-zinc-50 md:text-[#1C2F46] sm:text-3xl">
            Book
          </span>
          <span className="hidden rounded-full border border-zinc-200 bg-white px-3 py-1 text-[11px] font-semibold tracking-normal text-zinc-500 normal-case md:inline-block cursor-default">
            Booking Service
          </span>
        </div>
      </div>
    </header>
  )
}
