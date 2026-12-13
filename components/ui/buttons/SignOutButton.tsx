"use client"

import { useRouter } from "next/navigation"
import { Logout } from "@/actions/logout-action"

export const SignOutButton = () => {
  const router = useRouter()

  const handleLogout = async () => {
    try {
      await Logout()

      router.replace("/")
      router.refresh()
    } catch (error) {
      console.error("Failed to logout:", error)
    }
  }

  return (
    <button
      className="button"
      onClick={handleLogout}
    >
      Logout
    </button>
  )
}
