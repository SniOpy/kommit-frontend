import ConnectionCheck from '@/components/pages/Home/ConnectionCheck'
import { homeContent } from '@/data/home'
import { fetchDbHealth, fetchServerHealth, healthKeys } from '@/lib/api/health'

async function checkServer() {
  const health = await fetchServerHealth()
  return { isOk: true, message: homeContent.serverOk(Math.round(health.uptime)) }
}

async function checkDatabase() {
  const health = await fetchDbHealth()
  return health.status === 'ok'
    ? { isOk: true, message: homeContent.databaseOk(health.latencyMs) }
    : { isOk: false, message: homeContent.databaseUnreachable }
}

export default function HomePage() {
  return (
    <main className="mx-auto flex max-w-xl flex-col gap-6 p-8">
      <header>
        <h1 className="text-2xl font-semibold">{homeContent.title}</h1>
        <p className="text-muted-foreground">{homeContent.subtitle}</p>
      </header>
      <ConnectionCheck
        title={homeContent.server.title}
        description={homeContent.server.description}
        buttonLabel={homeContent.server.button}
        queryKey={healthKeys.server}
        check={checkServer}
      />
      <ConnectionCheck
        title={homeContent.database.title}
        description={homeContent.database.description}
        buttonLabel={homeContent.database.button}
        queryKey={healthKeys.database}
        check={checkDatabase}
      />
    </main>
  )
}
