import { Loader2Icon } from 'lucide-react'
import { Button } from '@/components/ui/button'

type SubmitButtonProps = {
  label: string
  pendingLabel: string
  isPending: boolean
  disabled: boolean
}

// RM17 : pendant l'appel, le libellé laisse place à un spinner, annoncé seulement aux lecteurs d'écran.
export default function SubmitButton({ label, pendingLabel, isPending, disabled }: SubmitButtonProps) {
  return (
    <Button variant="large" type="submit" disabled={disabled}>
      {isPending ? (
        <>
          <Loader2Icon aria-hidden className="size-5 animate-spin" />
          <span className="sr-only">{pendingLabel}</span>
        </>
      ) : (
        label
      )}
    </Button>
  )
}
