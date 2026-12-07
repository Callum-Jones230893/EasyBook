"use client"

import { FormEvent, useState } from "react"
import * as chrono from "chrono-node"
import { Stage } from "@/lib/types/types"

type ChatInputProps = {
  stage: Stage
  onSubmitText: (text: string) => void
  onSubmitDate: (date: Date) => void
  onProgress: () => void
}

export const ChatInput = ({ stage, onSubmitText, onSubmitDate, onProgress }: ChatInputProps) => {
 const [inputText, setInputText] = useState("")

  const parsedDate =
    stage === "date" && inputText.trim()
      ? chrono.parseDate(inputText, new Date(), { forwardDate: true })
      : null

  const isButtonStage =
    stage === "select_site" ||
    stage === "job_type" ||
    stage === "confirm" ||
    stage === "complete"

  if (isButtonStage) {
    return (
      <div className="py-2 text-center text-xs text-muted-foreground">
        {stage === "complete" ? "Booking complete" : ""}
      </div>
    )
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    const trimmed = inputText.trim()
    if (!trimmed) return

    if (stage === "date") {
      if (!parsedDate) return
      onSubmitDate(parsedDate)
    } else {
      onSubmitText(trimmed)
    }
    setInputText("")
  }

  const placeholders: Partial<Record<Stage, string>> = {
    customer_info: "Enter your company name...",
    site_info: "Enter site name or address...",
    date: "e.g., Next Monday at 9am...",
    notes: "Add optional notes...",
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-2">
      {stage === "date" && inputText.trim() && (
        <div className="px-1 text-xs">
          {parsedDate ? (
            <span className="text-green-600">
              Date: {parsedDate.toLocaleString()}
            </span>
          ) : (
            <span className="text-red-600">
              Enter a correct date or time
            </span>
          )}
        </div>
      )}

      <div className="flex items-center gap-2">
        <input
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder={placeholders[stage] ?? "Type a message..."}
          className="flex-1 rounded-md border border-[#d9dfe5] px-3 py-2 text-sm"
        />

        {stage === "notes" && (
          <button
            type="button"
            onClick={() => {
              setInputText("")
              onProgress()
            }}
            className="rounded-md border border-[#d9dfe5] px-3 py-2 text-sm"
          >
            Continue
          </button>
        )}

        <button
          type="submit"
          disabled={!inputText.trim() || (stage === "date" && !parsedDate)}
          className="rounded-md px-4 py-2 text-sm font-medium disabled:opacity-50"
        >
          Submit
        </button>
      </div>
    </form>
  )
}
