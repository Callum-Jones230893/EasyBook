import { getRole } from "@/supabase/queries"
import { createClient } from "@/supabase/serverClient"
import { redirect } from "next/navigation"

export const DashboardRedirect = async () => {
  const supabase = await createClient()
  const { data, error } = await supabase.auth.getClaims()

  if (error || !data?.claims) {
    redirect("/")
  }

  const { data: profile } = await getRole(supabase)

  if (profile === "admin") {
    redirect("/admin")
  } else if (profile?.role === "customer") {
    redirect("/customer")
  } else {
    redirect("/")
  }
  return null
}