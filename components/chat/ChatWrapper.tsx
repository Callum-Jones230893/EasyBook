import { getCustomer, getJobSite } from "@/supabase/queries"
import { createClient } from "@/supabase/serverClient"
import { Chat } from "./Chat"
import { redirect } from "next/navigation"

export const ChatWrapper = async () => {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect("/")
  }

  const { data: customer } = await getCustomer(supabase, user.id)
  const { data: site } = customer
    ? await getJobSite(supabase, customer.id)
    : { data: [] }

  return (
    <div className="flex h-160 min-h-0 w-81 flex-col md:w-120 overflow-hidden rounded-2xl border border-[#d9dfe5] bg-white shadow-sm">
      <div className="flex h-full min-h-0 flex-col">
        <div className="flex items-center justify-between border-b border-[#d9dfe5] bg-zinc-50/80 px-6 py-4">
          <div className="flex items-center gap-3">
            <div>
              <h2 className="text-base font-semibold text-[#1C2F46]">
                Booking Assistant
              </h2>
              <p className="text-xs text-zinc-400">
                Natural-language scheduling
              </p>
            </div>
          </div>
        </div>
        <div className="scrollbar-gutter-auto relative min-h-0 flex-1 overflow-y-hidden">
          <Chat customer={customer} site={site ?? []} />
        </div>
      </div>
    </div>
  )
}
