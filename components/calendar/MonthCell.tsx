type MonthCellProps = {
  calendarEvent: {
    id: string | number
    title: string
  }
}

export const MonthCell = ({ calendarEvent }: MonthCellProps) => {
  return (
    <div className="w-full rounded bg-[#115cb8] px-1.5 py-0.5 text-xs font-medium text-white">
      {calendarEvent.title}
    </div>
  )
}