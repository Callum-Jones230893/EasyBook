import { getCustomer, getProfile } from "@/supabase/queries"
import { ProfileField } from "./ProfileField"
import { createClient } from "@/supabase/serverClient"
import { redirect } from "next/navigation"

export const ProfileWrapper = async () => {
  const supabase = await createClient()

  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect("/")
  }

  const { data: profile } = await getProfile(supabase, user.id)
  const { data: customer } = await getCustomer(supabase, user.id)

  const primarySite = profile?.job_sites?.[0]

  return (
    <section className="flex h-160 min-h-0 flex-col w-120 rounded-lg border shadow-md border-[#d9dfe5] text-zinc-300"> 
    <div className="flex h-full min-h-0 flex-col rounded-lg">
        <h2 className="text-center px-5 py-4 border-b border-[#d9dfe5] min-h-15">Your details</h2>
        <div className="flex justify-between items-center px-4 py-2.5 text-sm min-h-15">
          <span className="text-sm font-medium leading-none">Company name</span>
          <ProfileField text={customer?.company_name ?? "" } />
        </div>
        <div className="flex justify-between items-center px-4 py-2.5 text-sm min-h-15">
          <span className="text-sm font-medium leading-none">Business email</span>
          <ProfileField text={customer?.email ?? "" } />
        </div>
        <div className="flex justify-between items-center px-4 py-2.5 text-sm min-h-15">
          <span className="text-sm font-medium leading-none">Business phone</span>
          <ProfileField text={customer?.phone ?? "" } />
        </div>
        <div className="flex justify-between items-center px-4 py-2.5 text-sm min-h-15">
          <span className="text-sm font-medium leading-none">Primary site location</span>
          <ProfileField text={primarySite?.site_name ?? "No site added"} />
        </div>
      </div>
    </section>
  )
}