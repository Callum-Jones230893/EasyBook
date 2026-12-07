import { createClient } from "@/supabase/browserClient";
import { CustomerType } from "@/supabase/queries";
import { JobInfo } from "../lib/types/types";

export async function submitBooking(
  jobInfo: JobInfo,
  existingCustomer: CustomerType | null
) {
  const supabase = createClient();
  let customerId = existingCustomer?.id;
  let siteId = jobInfo.selectedSiteId;

  if (!customerId) {
    const { data: { user } } = await supabase.auth.getUser()

    const customerEmail = jobInfo.email.trim() || user?.email
    if (!customerEmail) throw new Error("Please provide a customer email")

    const { data, error } = await supabase
      .from("customers")
      .insert({
        user_id: user?.id ?? null,
        company_name: jobInfo.companyName,
        contact_name: jobInfo.contactName || jobInfo.companyName,
        email: customerEmail,
        phone: jobInfo.phone || null,
      })
      .select("id")
      .single()

    if (error) throw error
    customerId = data.id
  }

  if (!siteId) {
    const { data, error } = await supabase
      .from("job_sites")
      .insert({
        customer_id: customerId,
        site_name: jobInfo.newSiteName,
        address: jobInfo.newSiteAddress,
      })
      .select("id")
      .single();

    if (error) throw error;
    siteId = data.id;
  }

  if (!jobInfo.parsedDate) throw new Error("Error finding scheduled date");

  const startAt = jobInfo.parsedDate
  const endAt = new Date(startAt.getTime() + 60 * 60 * 1000)

  const { error } = await supabase.from("jobs").insert({
    customer_id: customerId,
    job_site_id: siteId,
    job_type: jobInfo.jobType,
    start_at: startAt.toISOString(),
    end_at: endAt.toISOString(),
    customer_notes: jobInfo.notes || null,
    customer_preferred_date: startAt.toISOString(),
  });

  if (error) throw error;
}