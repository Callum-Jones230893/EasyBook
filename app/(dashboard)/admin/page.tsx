import { Suspense } from "react"
import { AdminDashboard } from "@/components/views/AdminDashboard"

export default async function Admin() {
  
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <AdminDashboard />
    </Suspense>
  ) 
}