type MonthCellProps = {
  calendarEvent: {
    id: string | number
    title: string
    calendarId?: string
    customerName?: string
    jobType?: string
    siteLocation?: string
  }
}

const jobTypeStyles: Record<string, string> = {
  quote_approved: "bg-amber-500 text-white font-bold",
  quote_pending: "bg-amber-100 text-amber-800 border border-amber-400",

  maintenance_approved: "bg-blue-600 text-white font-bold",
  maintenance_pending: "bg-blue-50 text-blue-800 border border-blue-300",

  cleaning_approved: "bg-emerald-600 text-white font-bold",
  cleaning_pending: "bg-emerald-50 text-emerald-800 border border-emerald-300",

  both_approved: "bg-purple-600 text-white font-bold",
  both_pending: "bg-purple-50 text-purple-800 border border-purple-300",
}

export const MonthCell = ({ calendarEvent }: MonthCellProps) => {
  const jobClass = jobTypeStyles[calendarEvent.calendarId ?? ""] ?? "bg-[#115cb8] text-white"

  return (
    <div className={`flex flex-col w-full rounded px-1.5 py-0.5 text-xs font-medium ${jobClass} cursor-pointer`}>
      <span>{calendarEvent.customerName}</span>
      <span>{calendarEvent.jobType}</span>
      <span>{calendarEvent.siteLocation}</span>
    </div>
  )
}