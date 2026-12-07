import { JobInfo, JobType, Message, Stage } from "@/lib/types/types"
import { JobSiteType } from "@/supabase/queries"
import { ChatMessage } from "./ChatMessage"

type ChatStageProps = {
  stage: Stage
  jobInfo: JobInfo
  sites: JobSiteType
  update: boolean
  nextStage: (infoSection: Partial<JobInfo>, nextStage: Stage, userReply: string) => void
  onConfirm: () => void
  messages: Message[]
}

const JOB_TYPES: { key: string; value: JobType }[] = [
  { key: "Quote", value: "quote" },
  { key: "Maintenance", value: "maintenance" },
  { key: "Cleaning", value: "cleaning" },
  { key: "Maintenance & Cleaning", value: "both" },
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
          {msg.from === "user" ? (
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
              onClick={() => nextStage({ selectedSiteId: site.id }, "job_type", site.site_name)}
              className="rounded-full border border-zinc-300 px-3 py-1.5 text-sm transition hover:bg-[#1C2F46]"
            >
              {site.site_name}
            </button>
          ))}
          <button
            type="button"
            onClick={() => nextStage({ selectedSiteId: "" }, "site_info", "Add new site")}
            className="rounded-full border border-zinc-300 px-3 py-1.5 text-sm transition hover:bg-[#1C2F46]"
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
              onClick={() => nextStage({ jobType: type.value }, "date", type.key)}
              className="rounded-full border border-zinc-300 px-3 py-1.5 text-sm transition hover:bg-[#1C2F46] hover:text-white"
            >
              {type.key}
            </button>
          ))}
        </div>
      )}

      {stage === "confirm" && (
        <div className="space-y-3 rounded-lg border border-zinc-200 bg-zinc-50 p-4">
          <span className="text-sm font-medium text-zinc-900">
            Review your booking
          </span>
          <ul className="space-y-1 text-sm text-zinc-600">
            {jobInfo.companyName && (
              <li>
                <span className="text-zinc-900">Company:</span>{" "}
                {jobInfo.companyName}
              </li>
            )}
            <li>
              <span className="text-zinc-900">Site:</span>{" "}
              {selectedSiteName}
            </li>
            <li>
              <span className="text-zinc-900">Job Type:</span>{" "}
              {selectedJob}
            </li>
            <li>
              <span className="text-zinc-900">Date:</span>{" "}
              {jobInfo.parsedDate?.toLocaleString() ?? "No date set"}
            </li>
            {jobInfo.notes && (
              <li>
                <span className="text-zinc-900">Notes:</span>{" "}
                {jobInfo.notes}
              </li>
            )}
          </ul>
          <button
            type="button"
            disabled={update}
            onClick={onConfirm}
            className="w-full rounded-md bg-zinc-900 py-2 text-sm font-medium text-white transition hover:bg-[#1C2F46] disabled:opacity-50"
          >
            {update ? "Creating booking..." : "Confirm Booking"}
          </button>
        </div>
      )}
    </div>
  )
}