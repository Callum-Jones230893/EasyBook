import { getCustomer, getRole } from "@/supabase/queries"
import { createClient } from "@/supabase/serverClient"
import { redirect } from "next/navigation"

export default async function MainPage() {
  const supabase = await createClient()
  const { data, error } = await supabase.auth.getClaims()

  if (error || data?.claims) {
    redirect("/")
  }

  const { data: { profile } } = await getRole

  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        
      </main>
    </div>
  );
}
