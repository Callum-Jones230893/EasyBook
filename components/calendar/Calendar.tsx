"use client"

import { useEffect, useMemo, useState } from "react"
import { useCalendarApp, ScheduleXCalendar } from "@schedule-x/react"
import {
  createViewDay,
  createViewMonthAgenda,
  createViewMonthGrid,
  createViewWeek,
} from "@schedule-x/calendar"
import { createEventModalPlugin } from "@schedule-x/event-modal"
import "@schedule-x/theme-default/dist/index.css"
import "temporal-polyfill/global"
import { ScheduledJobs } from "@/lib/types/types"
import { MonthCell } from "./MonthCell"

type CalendarProps = {
  scheduled: ScheduledJobs[]
}

export const Calendar = ({ scheduled }: CalendarProps) => {
  const [eventModal] = useState(() => createEventModalPlugin())

  const getCalendarId = (jobType: string, status: string) => {
    const casedStatus = status.toLowerCase()

    const isApproved = casedStatus === "confirmed" || casedStatus === "approved"
    return `${jobType.toLowerCase()}_${isApproved ? "approved" : "pending"}`
  }

  const parsedEvents = useMemo(
    () =>
      scheduled
        .filter((job) => job.status !== "cancelled")
        .map((job) => ({
          id: job.id,
          title: job.title,
          customerName: job.contactName,
          jobType: job.jobType,
          siteLocation: job.siteName,
          calendarId: getCalendarId(job.jobType, job.status),
          start: Temporal.Instant.from(job.startIso).toZonedDateTimeISO(
            "Europe/Stockholm",
          ),
          end: Temporal.Instant.from(job.endIso).toZonedDateTimeISO(
            "Europe/Stockholm",
          ),
          location: `${job.siteName} ${job.address}`,
          description: [
            `Contact: ${job.contactName} ${job.phone}`,
            job.notes ? `Notes: ${job.notes}` : null,
          ]
            .filter(Boolean)
            .join("\n"),
        })),
    [scheduled],
  )

  const monthView = createViewMonthGrid()

  const calendar = useCalendarApp({
    views: [
      monthView,
      createViewWeek(),
      createViewDay(),
      createViewMonthAgenda(),
    ],
    defaultView: monthView.name,
    monthGridOptions: {
      nEventsPerDay: 3,
    },
    timezone: "Europe/Stockholm",
    plugins: [eventModal],
    calendars: {
      quote_approved: {
        colorName: "quote_approved",
        lightColors: {
          main: "#d97706",
          container: "#f59e0b",
          onContainer: "#ffffff",
        },
      },
      quote_pending: {
        colorName: "quote_pending",
        lightColors: {
          main: "#fbbf24",
          container: "#fef3c7",
          onContainer: "#92400e",
        },
      },
      maintenance_approved: {
        colorName: "maintenance_approved",
        lightColors: {
          main: "#1d4ed8",
          container: "#2563eb",
          onContainer: "#ffffff",
        },
      },
      maintenance_pending: {
        colorName: "maintenance_pending",
        lightColors: {
          main: "#93c5fd",
          container: "#eff6ff",
          onContainer: "#1e40af",
        },
      },
      cleaning_approved: {
        colorName: "cleaning_approved",
        lightColors: {
          main: "#047857",
          container: "#059669",
          onContainer: "#ffffff",
        },
      },
      cleaning_pending: {
        colorName: "cleaning_pending",
        lightColors: {
          main: "#6ee7b7",
          container: "#ecfdf5",
          onContainer: "#065f46",
        },
      },
      both_approved: {
        colorName: "both_approved",
        lightColors: {
          main: "#6d28d9",
          container: "#7c3aed",
          onContainer: "#ffffff",
        },
      },
      both_pending: {
        colorName: "both_pending",
        lightColors: {
          main: "#c4b5fd",
          container: "#f5f3ff",
          onContainer: "#5b21b6",
        },
      },
    },
    events: parsedEvents,
  })

  useEffect(() => {
    calendar?.events.set(parsedEvents)
  }, [calendar, parsedEvents])

  return (
    <div className="flex w-full justify-center px-5 cursor-default">
      <ScheduleXCalendar
        calendarApp={calendar}
        customComponents={{ monthGridEvent: MonthCell }}
      />
    </div>
  )
}
