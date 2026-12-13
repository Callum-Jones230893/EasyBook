import CustomerDashboard from "@/components/views/CustomerDashboard"

import { Suspense } from "react"

export default async function Customer() {
  
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <CustomerDashboard />
    </Suspense>
  )
}