import { Suspense } from "react"
import { AdminDashboard } from "@/components/views/AdminDashboard"
import { connection } from "next/server"
import { getRole } from "@/supabase/queries"
import { createClient } from "@/supabase/serverClient"
import { redirect } from "next/navigation"

export default async function Admin() {
  await connection()

  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) redirect("/")

  const { data: profile } = await getRole(supabase, user.role!)

  if (profile?.role !== "admin") {
    redirect("/customer")
  }

  return (
    <Suspense fallback={<div>Loading...</div>}>
      <AdminDashboard />
    </Suspense>
  ) 
}