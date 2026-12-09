import { DashboardRedirect } from "@/components/DashboardRedirect"
import { Suspense } from "react"

export default async function Dashboard() {
  return (
    <Suspense fallback={<p>Redirecting...</p>}>
      <DashboardRedirect />
    </Suspense>
  )
}
