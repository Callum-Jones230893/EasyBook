"use server"

import { createClient } from "@/supabase/serverClient"
import { loginSchema } from "./schemas"
import z from "zod"
import { getRole } from "@/supabase/queries"

export const Login = async (userdata: z.infer<typeof loginSchema>) => {
  const supabase = await createClient()

  const { data, error } = await supabase.auth.signInWithPassword({
    email: userdata.email,
    password: userdata.password,
  })

  if (error) {
    return { error: error.message }
  }

  const { data: profile } = await getRole(supabase, data.user.id)

  return { role: profile?.role ?? "" }
}
