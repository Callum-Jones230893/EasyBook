export type JobType = "quote" | "maintenance" | "cleaning" | "both"

export type JobInfo = {
  companyName: string
  contactName: string
  email: string
  phone: string
  selectedSiteId: string
  newSiteName: string
  newSiteAddress: string
  jobType: string
  parsedDate: Date | null
  notes: string
}

export type Stage =
  | "customer_info"
  | "site_info"
  | "select_site"
  | "job_type"
  | "date"
  | "notes"
  | "confirm"
  | "complete"

  
export type Message = {
  id: string
  from: "chat" | "user"
  text: string
}