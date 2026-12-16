import {
  JobInfo,
  JobType,
  Message,
  ReviewSummary,
  Stage,
} from "@/lib/types/types"
import { JobSiteType } from "@/supabase/queries"
import { ChatMessage } from "./ChatMessage"
import { BookingDetails } from "./BookingDetails"

type ChatStageProps = {
  stage: Stage
  jobInfo: JobInfo
  sites: JobSiteType
  update: boolean
  nextStage: (
    infoSection: Partial<JobInfo>,
    nextStage: Stage,
    userReply: string,
  ) => void
  onConfirm: (summary: ReviewSummary) => void
  messages: Message[]
}

const JOB_TYPES: { key: string; value: JobType }[] = [
  { key: "Quote", value: "Quote" },
  { key: "Maintenance", value: "Maintenance" },
  { key: "Cleaning", value: "Cleaning" },
  { key: "Maintenance & Cleaning", value: "Both" },
]

export const ChatStage = ({ stage, jobInfo, sites, update, nextStage, onConfirm, messages }: ChatStageProps) => {
  const selectedSiteName =
    jobInfo.newSiteName ||
    sites.find((site) => site.id === jobInfo.selectedSiteId)?.site_name
  const selectedJob =
    JOB_TYPES.find((t) => t.value === jobInfo.jobType)?.key ?? jobInfo.jobType

  return (
    <div className="space-y-4">
      {messages.map((msg) => (
        <div
          key={msg.id}
          className={`flex ${msg.from === "user" ? "justify-end" : "justify-start"}`}
        >
          {msg.summary ? (
            <BookingDetails summary={msg.summary} />
          ) : msg.from === "user" ? (
            <div className="max-w-[85%] rounded-2xl bg-[#1C2F46] px-4 py-2.5 text-sm text-white">
              {msg.text}
            </div>
          ) : (
            <ChatMessage text={msg.text} />
          )}
        </div>
  
      ))}

      {stage === "select_site" && (
        <div className="flex flex-wrap gap-2">
          {sites.map((site) => (
            <button
              key={site.id}
              type="button"
              onClick={() =>
                nextStage(
                  { selectedSiteId: site.id },
                  "job_type",
                  site.site_name,
                )
              }
              className="prompt"
            >
              {site.site_name}
            </button>
          ))}
          <button
            type="button"
            onClick={() =>
              nextStage({ selectedSiteId: "" }, "site_info", "Add new site")
            }
            className="prompt"
          >
            Add new site
          </button>
        </div>
      )}

      {stage === "job_type" && (
        <div className="flex flex-wrap gap-2">
          {JOB_TYPES.map((type) => (
            <button
              key={type.key}
              type="button"
              onClick={() =>
                nextStage({ jobType: type.value }, "date", type.key)
              }
              className="prompt"
            >
              {type.key}
            </button>
          ))}
        </div>
      )}

      {stage === "confirm" && (
        <div className="space-y-3 rounded-lg border border-zinc-200 bg-zinc-50 p-4 text-zinc-900">
          <span className="text-sm font-medium">Review your booking</span>
          <ul className="space-y-1 text-sm text-zinc-600">
            {jobInfo.companyName && (
              <li>
                <span>Company:</span> {jobInfo.companyName}
              </li>
            )}
            <li>
              <span>Site:</span> {selectedSiteName}
            </li>
            <li>
              <span>Job Type:</span> {selectedJob}
            </li>
            <li>
              <span>Date:</span>{" "}
              {jobInfo.parsedDate?.toLocaleString() ?? "No date set"}
            </li>
            {jobInfo.notes && (
              <li>
                <span>Notes:</span> {jobInfo.notes}
              </li>
            )}
          </ul>
          <button
            type="button"
            disabled={update}
            onClick={() =>
              onConfirm({
                companyName: jobInfo.companyName,
                siteName: selectedSiteName,
                jobType: selectedJob,
                date: jobInfo.parsedDate?.toLocaleString() ?? "No date set",
                notes: jobInfo.notes,
              })
            }
            className="w-full prompt shadow-lg"
          >
            {update ? "Creating booking..." : "Confirm Booking"}
          </button>
        </div>
      )}
    </div>
  )
}
