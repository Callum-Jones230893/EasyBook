"use server"


import { createClient } from "@/supabase/serverClient"
import { redirect } from "next/navigation"

export const Logout = async () => {
  const supabase = await createClient()
  
  const { error } = await supabase.auth.signOut()

  if (error) throw error

  redirect("/")
}