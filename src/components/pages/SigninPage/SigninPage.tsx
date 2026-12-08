import { Link } from 'react-router'
import AuthCard from '@/components/ui/AuthCard'
import { Button, buttonVariants } from '@/components/ui/button'
import SiteFooter from '@/components/ui/SiteFooter'
import Navbar from '@/components/ui/Navbar'
import TextField from '@/components/ui/TextField'
import { signinContent } from '@/data/auth'
import { headerContent } from '@/data/layout'

type SigninPageProps = {
  serverError?: string
  isSubmitDisabled?: boolean
}

export default function SigninPage({ serverError, isSubmitDisabled = false }: SigninPageProps) {
  return (
    <div className="flex min-h-svh flex-col items-center">
      <Navbar>
        <Link to="/signup" className={buttonVariants({ variant: 'primary' })}>
          {headerContent.signUp}
        </Link>
      </Navbar>
      <main className="flex w-full flex-1 flex-col items-center px-4 pt-12 pb-8 md:pt-[218px]">
        <AuthCard
          title={signinContent.title}
          footer={
            <>
              {signinContent.footerText}
              <Link to="/signup" className="text-primary">
                {signinContent.footerLink}
              </Link>
              {signinContent.footerEnd}
            </>
          }
        >
          <form noValidate className="flex w-full flex-col gap-5">
            <TextField
              id="signin-email"
              name="email"
              type="email"
              label={signinContent.emailLabel}
              placeholder={signinContent.emailPlaceholder}
              autoComplete="email"
            />
            <TextField
              id="signin-password"
              name="password"
              type="password"
              label={signinContent.passwordLabel}
              autoComplete="current-password"
            />
            {/* Espace réservé de la maquette, accueille l'erreur serveur (RM13). */}
            <div className="flex h-[65px] items-center">
              {serverError && (
                <p role="alert" className="text-xs text-destructive">
                  {serverError}
                </p>
              )}
            </div>
            <Button variant="large" type="submit" disabled={isSubmitDisabled}>
              {signinContent.submit}
            </Button>
          </form>
        </AuthCard>
      </main>
      <SiteFooter />
    </div>
  )
}
