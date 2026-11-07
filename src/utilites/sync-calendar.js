import mongoose from 'mongoose'
import ical from 'node-ical'

// Supply the ICS endpoint when starting/registering this job.
const ICS_URL = process.env.CALENDAR_ICS_URL + process.env.CALENDAR_TOKEN

const CalendarEvent =
  mongoose.models.CalendarEvent ||
  mongoose.model(
    'CalendarEvent',
    new mongoose.Schema(
      {
        uid: { type: String, required: true },
        title: { type: String, required: true },
        description: { type: String, default: '' },
        location: { type: String, default: '' },
        start: { type: Date, required: true },
        end: { type: Date, default: null },
        url: { type: String, default: '' },
      },
      { timestamps: true },
    ).index({ uid: 1, start: 1 }, { unique: true }),
  )

export async function syncCalendar() {
  if (!ICS_URL) {
    console.warn('[cronjob] > [calendar-sync] Set CALENDAR_ICS_URL')
    return
  }

  const response = await fetch(ICS_URL)
  if (!response.ok) {
    throw new Error(`ICS request failed: HTTP ${response.status}`)
  }

  const source = await response.text()
  const parsed = await ical.async.parseICS(source)
  let upserted = 0

  for (const item of Object.values(parsed)) {
    if (!item || item.type !== 'VEVENT' || !item.start || !item.uid) continue

    const start = new Date(item.start)
    if (Number.isNaN(start.getTime())) continue

    const end = item.end ? new Date(item.end) : null
    const filter = { uid: String(item.uid), start }

    await CalendarEvent.updateOne(
      filter,
      {
        $set: {
          uid: String(item.uid),
          title: String(item.summary || 'Untitled event'),
          description: String(item.description || ''),
          location: String(item.location || ''),
          start,
          end: end && !Number.isNaN(end.getTime()) ? end : null,
          url: String(item.url || ''),
        },
      },
      { upsert: true },
    )
    upserted += 1
  }

  console.log(`[calendar-sync] Synced ${upserted} event record(s) from ICS.`)
}

/**
 * Register this alongside your other cron jobs.
 * Pass the project's existing cronjob helper as the second argument.
 */
export async function registerCalendarSync(client, cronjob, schedule = '*/15 * * * *') {
  const jobname = 'calendar-ics-sync'
  return await cronjob(
    true,
    jobname,
    client,
    schedule,
    async () => {
      try {
        await syncCalendar()
      } catch (error) {
        console.error(`[cronjob] [${Date.now()}] >> ${jobname} failed:`, error)
      }
    },
    false,
  )
}

export default { registerCalendarSync, syncCalendar }
