import { JobType } from "../types/types"

export const JOB_DURATION: Record<JobType, number> = {
  quote: 30,
  maintenance: 120,
  cleaning: 180,
  both: 240,
}