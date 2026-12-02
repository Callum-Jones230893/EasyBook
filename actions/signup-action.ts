"use server"

import { createClient } from "@/lib/supabase/serverClient"
import { signUpSchema } from "./schemas"
import z from "zod"

export const Signup = async (userdata: z.infer<typeof signUpSchema>) => {
  const supabase = await createClient()

  const {
    data: { user },
    error,
  } = await supabase.auth.signUp({
    email: userdata.email,
    password: userdata.password,
  })

  if (error) throw error

  if (user && user.email) {
    const { error: profileError } = await supabase.from("profiles").insert({
      id: user.id,
      email: user.email,
      name: userdata.name,
    })

    if (profileError) throw profileError
  }

  return { success: true }
}
