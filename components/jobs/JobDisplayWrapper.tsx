import { JobsType } from "@/supabase/queries"
import { JobCard } from "./JobCard"

type JobDisplayWrapperProps = {
  jobs: JobsType
}

export const JobDisplayWrapper = ({ jobs }: JobDisplayWrapperProps) => {
  return (
    <div className="flex flex-col rounded-lg border border-gray-200 p-5 shadow-gray-200 w-[90%] lg:w-100 h-250 max-h-[90vh] overflow-auto shadow-lg gap-3">
      {jobs.map((job) => (
        <div key={job.id}>
          <JobCard job={job} />
        </div>
      ))}
    </div>
  )
}
