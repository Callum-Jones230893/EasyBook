import { getJobs, getRole } from "@/supabase/queries"
import { createClient } from "@/supabase/serverClient"
import { redirect } from "next/navigation"
import { Calendar } from "../calendar/Calendar"
import { ScheduledJobs } from "@/lib/types/types"
import { JobDisplayWrapper } from "../jobs/JobDisplayWrapper"
import { connection } from "next/server"

export const AdminDashboard = async () => {
  await connection()
  const supabase = await createClient()
  
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) redirect("/")

  const { data: profile } = await getRole(supabase, user.id)

  if (profile?.role !== "admin") {
    redirect("/customer")
  }

  const { data: jobs } = await getJobs(supabase)
  
  const scheduled: ScheduledJobs[] = (jobs ?? []).map((job) => ({
    id: job.id,
    title: `${job.job_type} — ${job.customers?.company_name ?? "Customer"}`,
    jobType: job.job_type,
    status: job.status ?? "pending_approval",
    startIso: job.start_at,
    endIso: job.end_at,
    companyName: job.customers?.company_name ?? "",
    contactName: job.customers?.contact_name ?? "",
    phone: job.customers?.phone ?? "",
    siteName: job.job_sites?.site_name ?? "",
    address: job.job_sites?.address ?? "",
    notes: job.customer_notes ?? "",
  }))

  return (
    <div className="grid min-h-screen md:grid-cols-[1.3fr_1fr] place-items-center items-start my-10 gap-10">
        <Calendar scheduled={scheduled} />
        <JobDisplayWrapper jobs={jobs ?? []} />
    </div>
  )
}
