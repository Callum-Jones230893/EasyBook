import { getRole } from "@/supabase/queries"
import { createClient } from "@/supabase/serverClient"
import { redirect } from "next/navigation"

export default async function Portal() {
  const supabase = await createClient()

  const { data: { user }, error } = await supabase.auth.getUser()

  if (error || !user?.id) {
    redirect("/")
  }

  const { data: profile } = await getRole(supabase, user.id)  

  if (profile?.role === "admin") {
    redirect("/admin")
  } else if (profile?.role === "customer") {
    redirect("/customer")
  } else {
    redirect("/")
  }
  return null
}