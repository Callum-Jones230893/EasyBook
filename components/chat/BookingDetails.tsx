import { ReviewSummary } from "@/lib/types/types"

type BookingDetailsProps = {
  summary: ReviewSummary
}

export const BookingDetails = ({ summary }: BookingDetailsProps) => {
  return (
    <div className="space-y-3 rounded-lg border border-zinc-200 bg-zinc-50 p-4 text-zinc-900 w-full">
      <span className="text-sm font-medium">Review your booking</span>
      <ul className="space-y-1 text-sm text-zinc-600">
        {summary.companyName && (
          <li>
            <span>Company:</span> {summary.companyName}
          </li>
        )}
        <li>
          <span>Site:</span> {summary.siteName}
        </li>
        <li>
          <span>Job Type:</span> {summary.jobType}
        </li>
        <li>
          <span>Date:</span> {summary.date}
        </li>
        {summary.notes && (
          <li>
            <span>Notes:</span> {summary.notes}
          </li>
        )}
      </ul>
    </div>
  )
}
