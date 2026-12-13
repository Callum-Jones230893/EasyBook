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
      className="button"
      onClick={type === "confirm" ? () => handleAction("confirmed") : () => handleAction("cancelled")}
    >
      {type === "confirm" ? <p>Approve</p> : <p>Cancel</p>}
    </button>
  )
}
