"use server"

import { createClient } from "@/supabase/serverClient"
import { revalidatePath } from "next/cache"

export const updateJobStatus = async ( jobId: string, status: "confirmed" | "cancelled") => {
  const supabase = await createClient()

  const { error } = await supabase
    .from("jobs")
    .update({ status })
    .eq("id", jobId)

  if (error) throw new Error(error.message)

  revalidatePath("/admin")
}