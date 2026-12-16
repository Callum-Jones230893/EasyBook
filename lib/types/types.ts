export type JobType = "Quote" | "Maintenance" | "Cleaning" | "Both"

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

export type ReviewSummary = {
  companyName?: string
  siteName?: string
  jobType?: string
  date: string
  notes?: string
}

export type Message = {
  id: string
  from: "chat" | "user"
  text: string
  summary?: ReviewSummary
}

export type ScheduledJobs = {
  id: string
  title: string
  jobType: string
  status: string
  startIso: string
  endIso: string
  companyName: string
  contactName: string
  phone: string
  siteName: string
  address: string
  notes: string
}
