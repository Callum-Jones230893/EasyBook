import { getCustomer, getJobSite } from "@/supabase/queries"
import { createClient } from "@/supabase/serverClient"
import { Chat } from "./Chat"
import { redirect } from "next/navigation"

export const ChatWrapper = async () => {
  const supabase = await createClient()

    const { data: { user } } = await supabase.auth.getUser()
  
    if (!user) {
      redirect("/")
    }
  

  const { data: customer} = await getCustomer(supabase, user.id)
  const { data: site } = customer
    ? await getJobSite(supabase, customer.id)
    : { data: [] }

  return (
    <div className="flex h-160 min-h-0 flex-col w-120 rounded-lg border shadow-md border-[#d9dfe5]">
      <div className="flex h-full min-h-0 flex-col rounded-lg">
        <h2 className="text-center border-b border-[#d9dfe5] px-5 py-4">
          Assistant
        </h2>
        <div className="relative overflow-y-hidden scrollbar-gutter-auto min-h-0 flex-1">
          <Chat customer={customer} site={site ?? []} />
        </div>
      </div>
    </div>
  )
}
