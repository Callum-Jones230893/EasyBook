import { getRole } from "@/supabase/queries"
import { createClient } from "@/supabase/serverClient"
import { redirect } from "next/navigation"

export default async function Portal() {
  const supabase = await createClient()

  const { data, error } = await supabase.auth.getClaims()

  if (error || data?.claims) {
    redirect("/")
  }

  const {
    data: { role },
  } = await getRole(supabase)

  role === "admin"
    ? redirect("/admin")
    : role === "customer"
      ? redirect("/customer")
      : redirect("/")
}
