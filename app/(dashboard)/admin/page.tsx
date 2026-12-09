import { Suspense } from "react"
import { AdminDashboard } from "@/components/views/AdminDashboard"
import { connection } from "next/server"

export default async function AdminPage() {
  await connection()

  return (
    <Suspense fallback={<div>Loading...</div>}>
      <AdminDashboard />
    </Suspense>
  ) 
}