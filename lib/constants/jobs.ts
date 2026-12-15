import { JobType } from "../types/types"

export const JOB_DURATION: Record<JobType, number> = {
  Quote: 30,
  Maintenance: 120,
  Cleaning: 180,
  Both: 240,
}