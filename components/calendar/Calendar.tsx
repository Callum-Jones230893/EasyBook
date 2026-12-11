"use client"

import { useMemo, useState } from "react"
import { useCalendarApp, ScheduleXCalendar } from "@schedule-x/react"
import { createViewDay, createViewMonthAgenda, createViewMonthGrid, createViewWeek } from "@schedule-x/calendar"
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
  
  const parsedEvents = useMemo(
    () =>
      scheduled.map((job) => ({
        id: job.id,
        title: job.title,
        start: Temporal.Instant.from(job.startIso).toZonedDateTimeISO(
          "Europe/Stockholm"
        ),
        end: Temporal.Instant.from(job.endIso).toZonedDateTimeISO(
          "Europe/Stockholm"
        ),
        location: `${job.siteName} ${job.address}`,
        description: [`Contact: ${job.contactName} (${job.phone})`, job.notes ? `Notes: ${job.notes}` : null]
          .filter(Boolean)
          .join("\n"),
      })),
    [scheduled]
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
    timezone: "Europe/Stockholm",
    plugins: [eventModal],
    calendars: {

    },
    events: parsedEvents,
  })

  return (
    <div>
      <ScheduleXCalendar calendarApp={calendar} customComponents={{ monthGridEvent: MonthCell }} />
    </div>
  )
}
