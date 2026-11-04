import * as cron from 'cron'

export default async function cronjob(start, name, client, expression, action, done) {
  let unknownJobs = 0
  if (!name) {
    unknownJobs++
    name = `untitled-cron-job-0${unknownJobs}`
  }

  // we need discord client
  if (!client) {
    console.error('[cronjob] missing discord client')
    return 2
  }

  // we need cron expression validation
  const validation = cron.validateCronExpression(expression)
  if (!validation.valid) {
    console.error(`[cornjob] validation error: ${validation.error}`)
    return 2
  }

  // action needs to exist and be a function
  if (typeof action != 'function') {
    console.log('[cronjob] no action function provided, using fallback')
    action = async () => console.log(`[cronjob] ${name} doing nothing...`)
  }

  // same goes for done
  if (typeof done != 'function') {
    console.log('[cronjob] no done function provided, using fallback...')
    done = async () => console.log(`[cronjob] ${name} done.`)
  }

  // create the cronJob
  const job = new cron.CronJob(expression, action, done)

  job.name = name

  if (start) {
    console.log(
      `[cronjob] starting "${name}" job, next run is in appox. ${Math.floor(cron.timeout(expression) / 1000)} seconds`,
    )
    job.start()
  }

  // return the job
  return job
}
