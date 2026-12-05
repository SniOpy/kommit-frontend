import { useQuery, type QueryKey } from '@tanstack/react-query'
import { CircleCheckIcon, CircleXIcon, LoaderCircleIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { homeContent } from '@/data/home'

export type CheckOutcome = {
  isOk: boolean
  message: string
}

type ConnectionCheckProps = {
  title: string
  description: string
  buttonLabel: string
  queryKey: QueryKey
  check: () => Promise<CheckOutcome>
}

export default function ConnectionCheck({ title, description, buttonLabel, queryKey, check }: ConnectionCheckProps) {
  const { data, isError, isFetching, refetch } = useQuery({
    queryKey,
    queryFn: check,
    enabled: false,
    retry: false,
  })

  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col items-start gap-3">
        <Button onClick={() => refetch()} disabled={isFetching}>
          {buttonLabel}
        </Button>
        {isFetching ? (
          <p className="flex items-center gap-2 text-sm text-muted-foreground">
            <LoaderCircleIcon className="size-4 animate-spin" />
            {homeContent.pending}
          </p>
        ) : isError ? (
          <p className="flex items-center gap-2 text-sm text-destructive">
            <CircleXIcon className="size-4" />
            {homeContent.networkError}
          </p>
        ) : data ? (
          <p className={`flex items-center gap-2 text-sm ${data.isOk ? 'text-emerald-600' : 'text-destructive'}`}>
            {data.isOk ? <CircleCheckIcon className="size-4" /> : <CircleXIcon className="size-4" />}
            {data.message}
          </p>
        ) : null}
      </CardContent>
    </Card>
  )
}
