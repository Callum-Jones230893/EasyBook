"use server"

import { createClient } from "@/supabase/serverClient"
import { CustomerType } from "@/supabase/queries"
import { JobInfo, JobType } from "../lib/types/types"
import { JOB_DURATION } from "@/lib/constants/jobs"
import { revalidatePath } from "next/cache"

export const submitBooking = async ( jobInfo: JobInfo, existingCustomer: CustomerType | null ) => {
  const supabase = await createClient()
  let customerId = existingCustomer?.id
  let siteId = jobInfo.selectedSiteId

  if (!customerId) {
    const { data: { user } } = await supabase.auth.getUser()

    const customerEmail = jobInfo.email.trim() || user?.email
    if (!customerEmail) throw new Error("Please provide a customer email")

    const { data, error } = await supabase
      .from("customers")
      .insert({
        user_id: user?.id ?? null,
        company_name: jobInfo.companyName,
        contact_name: jobInfo.contactName || jobInfo.companyName,
        email: customerEmail,
        phone: jobInfo.phone || null,
      })
      .select("id")
      .single()

    if (error) throw error
    customerId = data.id
  }

  if (!siteId) {
    const { data, error } = await supabase
      .from("job_sites")
      .insert({
        customer_id: customerId,
        site_name: jobInfo.newSiteName,
        address: jobInfo.newSiteAddress,
      })
      .select("id")
      .single()

    if (error) throw error
    siteId = data.id
  }

  if (!jobInfo.parsedDate) throw new Error("Error finding scheduled date")

  const duration = JOB_DURATION[jobInfo.jobType as JobType] ?? 60
  const startAt = jobInfo.parsedDate
  const endAt = new Date(startAt.getTime() + duration * 60_000).toISOString()

  const { error } = await supabase.from("jobs").insert({
    customer_id: customerId,
    job_site_id: siteId,
    job_type: jobInfo.jobType,
    start_at: startAt.toISOString(),
    end_at: endAt,
    customer_notes: jobInfo.notes || null,
    customer_preferred_date: startAt.toISOString(),
  })

  revalidatePath("/admin")

  if (error) throw error
}
