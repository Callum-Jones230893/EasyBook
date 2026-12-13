import { createClient } from "./browserClient"
import { type QueryData } from "@supabase/supabase-js"

export type RoleType = QueryData<ReturnType<typeof getRole>>

export const getRole = async (supabase: ReturnType<typeof createClient>, userId: string) => {
  return await supabase
    .from("profiles")
    .select("role")
    .eq("id", userId)
    .maybeSingle()
}

export type CustomerType = QueryData<ReturnType<typeof getCustomer>>

export const getCustomer = async (supabase: ReturnType<typeof createClient>, userId: string) => {
  return await supabase
    .from("customers")
    .select("id, company_name, contact_name, email, phone")
    .eq("user_id", userId)
    .maybeSingle()
}

export type ProfileType = QueryData<ReturnType<typeof getProfile>>

export const getProfile = async (supabase: ReturnType<typeof createClient>, userId:string) => {
  return await supabase
    .from("customers")
    .select(`
      id,
      company_name,
      contact_name,
      email,
      phone,
      job_sites (
        id,
        site_name,
        address,
        site_contact_name,
        site_contact_phone,
        access_notes,
        coolroom_specs
      )
    `)
    .eq("user_id", userId)
    .maybeSingle()
}

export type JobSiteType = QueryData<ReturnType<typeof getJobSite>>

export const getJobSite = async (supabase: ReturnType<typeof createClient>, customerId: string) => {
  return await supabase
    .from("job_sites")
    .select(`
      id,
      site_name,
      address, 
      site_contact_name, 
      site_contact_phone, 
      access_notes, 
      coolroom_specs
    `)
    .eq("customer_id", customerId)
}

export type JobsType = QueryData<ReturnType<typeof getJobs>>

export const getJobs = async (supabase: ReturnType<typeof createClient>) => {
  return await supabase
    .from("jobs")
    .select(`
      id,
      job_type,
      status,
      start_at,
      end_at,
      customer_notes,
      customers (
        id,
        company_name,
        contact_name,
        phone
      ),
      job_site_id (
        address
      ),
      job_sites (
        id,
        site_name,
        address
      )
    `)
    .order("start_at", { ascending: true })
}
