import { getCustomer, getProfile } from "@/supabase/queries"
import { ProfileField } from "./ProfileField"
import { createClient } from "@/supabase/serverClient"
import { redirect } from "next/navigation"

export const ProfileWrapper = async () => {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect("/")
  }

  const { data: profile } = await getProfile(supabase, user.id)
  const { data: customer } = await getCustomer(supabase, user.id)

  const primarySite = profile?.job_sites?.[0]

  return (
    <section className="flex h-160 min-h-0 w-81 flex-col md:w-120 overflow-hidden rounded-2xl border border-[#d9dfe5] bg-white shadow-sm">
      <div className="flex h-full min-h-0 flex-col ">
        <div className="flex items-center justify-between border-b border-[#d9dfe5] bg-zinc-50/80 px-6 py-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
              Account Profile
            </p>
            <h2 className="font-semibold text-[#1C2F46]">Your details</h2>
          </div>
        </div>
        <div className="divide-y divide-zinc-100 px-6 py-2">
          <div className="profile-field py-3.5">
            <span className="text-xs font-semibold uppercase tracking-wide text-zinc-400">
              Company name
            </span>
            <ProfileField text={customer?.company_name ?? ""} />
          </div>
          <div className="profile-field py-3.5">
            <span className="text-xs font-semibold uppercase tracking-wide text-zinc-400">
              Business email
            </span>
            <ProfileField text={customer?.email ?? ""} />
          </div>
          {/* <div className="profile-field py-3.5">
            <span className="text-xs font-semibold uppercase tracking-wide text-zinc-400">
              Business phone
            </span>
            <ProfileField text={customer?.phone ?? ""} />
          </div> */}
          <div className="profile-field py-3.5">
            <span className="text-xs font-semibold uppercase tracking-wide text-zinc-400">
              Primary site location
            </span>
            <ProfileField text={primarySite?.site_name ?? "No site added"} />
          </div>
        </div>
      </div>
    </section>
  )
}
