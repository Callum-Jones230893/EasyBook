import { Suspense } from "react"
import { CustomerDashboard } from "@/components/views/CustomerDashboard"

export default function AdminPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <CustomerDashboard />
    </Suspense>
  )
}