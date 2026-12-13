"use client"

import { updateJobStatus } from "@/actions/job-approval-action"
import { JobsType } from "@/supabase/queries"
import { Approval } from "../ui/buttons/Approval"

type JobCardProps = {
  job: JobsType[0]
}

export const JobCard = ({ job }: JobCardProps) => {
  const formatTime = (iso: string) =>
    new Date(iso).toLocaleTimeString("sv-SE", {
      hour: "2-digit",
      minute: "2-digit",
    })

  const formatDate = (iso: string) =>
    new Date(iso).toLocaleDateString("sv-SE", {
      day: "numeric",
      month: "short",
    })

  const STATUS: Record<string, string> = {
    pending_approval: "Pending Approval",
    confirmed: "Confirmed",
    cancelled: "Cancelled",
    completed: "Completed",
  }

  return (
    <div className="w-full rounded-xl border border-gray-200 bg-white p-6 shadow-gray-200 shadow-lg md:p-8 min-h-107.54">
      <div className="flex flex-col flex-wrap items-start justify-between gap-3">
        <p
          className={`
            ${job.job_type === "Maintenance" && "bg-blue-600"} 
            ${job.job_type === "Quote" && "bg-amber-500"}
            ${job.job_type === "Cleaning" && "bg-emerald-600"}
            ${job.job_type === "Both" && "bg-purple-600"} 
            rounded w-full p-1 text-white
          `}
        >
          {job.job_type}
        </p>
        <p className={`${job.status === "confirmed" ? "bg-green-400/30" : job.status === "cancelled" ? "bg-red-500/30" : "bg-transparent"} rounded w-fit p-1`}>
          {STATUS[job.status] ?? job.status}
        </p>
        <p>{`${formatDate(job.start_at)} ${formatTime(job.start_at)} - ${formatDate(job.end_at)} ${formatTime(job.end_at)}`}</p>
      </div>
      <div className="flex flex-col mt-3 text-sm">
        <p>{job.customers.company_name}</p>
        <p>{job.job_site_id.address}</p>
      </div>
      {job.status === "pending_approval" && (
        <div className="flex justify-between my-2 ">
          <Approval type="confirm" jobId={job.id} />
          <Approval type="reject" jobId={job.id} />
        </div>
      )}
    </div>
  )
}
