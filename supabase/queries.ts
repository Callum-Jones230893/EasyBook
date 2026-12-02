import { createClient } from "./browserClient"
import { type QueryData } from "@supabase/supabase-js"

export type RoleType = QueryData<ReturnType<typeof getRole>>

export const getRole = async (supabase: ReturnType<typeof createClient>) => {
  return await supabase
    .from("profiles")
    .select("role")
    .maybeSingle()
}

export type CustomerType = QueryData<ReturnType<typeof getCustomer>>

export const getCustomer = async (supabase: ReturnType<typeof createClient>) => {
  return await supabase
    .from("customers")
    .select("id, company_name, contact_name, email, phone")
    .maybeSingle()
}