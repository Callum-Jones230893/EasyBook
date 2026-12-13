import { updateJobStatus } from "@/actions/job-approval-action"

type ApprovalType = {
  type: string
  jobId: string
}

export const Approval = ({ type, jobId }: ApprovalType) => {

  const handleAction = async (status: "confirmed" | "cancelled") => {
    await updateJobStatus(jobId, status)
  }

  return (
    <button
      className="flex items-center justify-center w-full px-4 py-2 h-9 rounded border border-[#3689dd] bg-white p-6 shadow-gray-200 shadow-lg max-w-30"
      onClick={type === "confirm" ? () => handleAction("confirmed") : () => handleAction("cancelled")}
    >
      {type === "confirm" ? <p>Approve</p> : <p>Cancel</p>}
    </button>
  )
}
