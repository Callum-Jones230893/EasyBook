import { getRole } from "@/supabase/queries"
import { createClient } from "@/supabase/serverClient"
import { redirect } from "next/navigation"

export default async function Admin() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) redirect("/")

  const { data: profile } = await getRole(supabase, user.role!)

  if (profile?.role !== "admin") {
    redirect("/customer")
  }

  return (
    <div>
      
    </div>
  )
}