import Portal from "@/components/Portal"
import { Suspense } from "react"

export default async function Dashboard() {
  return (
    <Suspense fallback={<p>Redirecting...</p>}>
      <Portal />
    </Suspense>
  )
}
