import cronjob from './cronjob.js'
// import client from '../client.js'

// args:// 
// -------
// start      :boolean          auto start the script or not
// name       :string           name of job
// client     :DiscordClient    client created to interact with discord
// expression :string           a cron express
// action     :function         a callback function to run at the above cron time
// done       :function|false   not really used 
// -------

const action = function () {
  console.log(`[cronjob] > [sync-achevements]`)
} 

export default await cronjob(
  true,
  jobname,
  'client',
  '* * * * *',
  async () => {},
  false,
)