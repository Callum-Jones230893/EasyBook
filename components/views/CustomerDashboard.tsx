import { getRole } from "@/supabase/queries"
import { createClient } from "@/supabase/serverClient"
import { redirect } from "next/navigation"
import { Calendar } from "../ui/calendar/Calendar"

export const CustomerDashboard = async () => {
  const supabase = await createClient()

  const { data, error } = await supabase.auth.getClaims()
  if (!data?.claims || error) {
    redirect("/")
  }

  return (
    <div>

    </div>
  )
}