"use client"

import { useState } from "react"
import { CustomerType, JobSiteType } from "@/supabase/queries"
import { ChatInput } from "./ChatInput"
import { ChatStage } from "./ChatStage"
import { JobInfo, Message, ReviewSummary, Stage } from "@/lib/types/types"
import { submitBooking } from "@/actions/submit-booking-action"
import { useRouter } from "next/navigation"

export type ChatPropsType = {
  customer: CustomerType | null
  site: JobSiteType
}

const STAGE_MESSAGES: Record<Stage, string> = {
  customer_info: "Welcome! What is your company name?",
  site_info: "What is the name or address of the job site?",
  select_site: "Which job site is this booking for?",
  job_type: "What type of job do you need?",
  date: "When would you like to schedule this? (e.g., 'Next Tuesday at 10am')",
  notes: "Any access codes or notes for the job? You can also skip this step.",
  confirm: "Review your booking details below to confirm",
  complete: "Your booking has been confirmed.",
}

export const Chat = ({ customer, site }: ChatPropsType) => {
  const router = useRouter()

  const start = () => {
    if (!customer || !customer.company_name) return "customer_info"
    if (site.length === 0) return "site_info"
    return "select_site"
  }

  const startingStage = start()
  const [stage, setStage] = useState<Stage>(startingStage)
  const [update, setUpdate] = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    { id: "initial", from: "chat", text: STAGE_MESSAGES[startingStage] },
  ])

  const [jobInfo, setJobInfo] = useState<JobInfo>({
    companyName: customer?.company_name ?? "",
    contactName: customer?.contact_name ?? "",
    email: customer?.email ?? "",
    phone: customer?.phone ?? "",
    selectedSiteId: site.length === 1 ? (site[0].id ?? "") : "",
    newSiteName: "",
    newSiteAddress: "",
    jobType: "",
    parsedDate: null,
    notes: "",
  })

  const nextStage = ( infoSection: Partial<JobInfo>, progressStage: Stage, userReply: string ) => {
    setJobInfo((prev) => ({ ...prev, ...infoSection }))
    setStage(progressStage)
    setMessages((prev) => [
      ...prev,
      { id: crypto.randomUUID(), from: "user", text: userReply },
      { id: crypto.randomUUID(), from: "chat", text: STAGE_MESSAGES[progressStage] },
    ])
  }

  const handleConfirm = async (summary: ReviewSummary) => {
    setUpdate(true)
    try {
      await submitBooking(jobInfo, customer)
      setMessages((prev) => [
        ...prev,
        {
          id: crypto.randomUUID(),
          from: "chat",
          text: "",
          summary
        },
        {
          id: crypto.randomUUID(),
          from: "chat",
          text: "Your booking has been submitted for approval",
        },
      ])
      setStage("complete")
    } catch (error) {
      console.error("Booking failed:", error)
    } finally {
      setUpdate(false)
    }
    router.refresh()
  }

  return (
    <div className="flex h-full min-h-0 flex-col">
      <div 
        ref={(anchor) => {if (anchor) anchor.scrollTop = anchor.scrollHeight}} 
        className="min-h-0 flex-1 overflow-y-auto p-4 scroll-smooth"
      >
        <ChatStage
          stage={stage}
          jobInfo={jobInfo}
          sites={site}
          update={update}
          nextStage={nextStage}
          onConfirm={handleConfirm}
          messages={messages}
        />
      </div>
      <div className="border-t border-[#d9dfe5] p-3">
        <ChatInput
          stage={stage}
          onSubmitText={(text) => {
            if (stage === "customer_info") {
              nextStage({ companyName: text }, site.length === 0 ? "site_info" : "select_site", text)
            } else if (stage === "site_info") {
              nextStage({ newSiteName: text }, "job_type", text)
            } else if (stage === "notes") {
              nextStage({ notes: text }, "confirm", text)
            }
          }}
          onSubmitDate={(date) => nextStage({ parsedDate: date }, "notes", date.toLocaleString())}
          onProgress={() => {if (stage === "notes") nextStage({ notes: "" }, "confirm", "skipped")}}
        />
      </div>
    </div>
  )
}
