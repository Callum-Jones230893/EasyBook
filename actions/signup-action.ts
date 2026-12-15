"use server"

import { createClient } from "@/supabase/serverClient"
import { signUpSchema } from "./schemas"
import z from "zod"

export const Signup = async (userdata: z.infer<typeof signUpSchema>) => {
  const supabase = await createClient()

  const { data: { user }, error } = await supabase.auth.signUp({
    email: userdata.email,
    password: userdata.password,
    options: {
      data: {
        full_name: userdata.full_name,
      },
    },
  })

  if (error) {
    return { error: error.message }
  }

  return { success: true }
}
