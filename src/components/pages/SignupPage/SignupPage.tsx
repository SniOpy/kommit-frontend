import { Link } from 'react-router'
import AuthCard from '@/components/ui/AuthCard'
import { Button, buttonVariants } from '@/components/ui/button'
import SiteFooter from '@/components/ui/SiteFooter'
import Navbar from '@/components/ui/Navbar'
import TextField from '@/components/ui/TextField'
import { signupContent } from '@/data/auth'
import { headerContent } from '@/data/layout'

type SignupPageProps = {
  errors?: {
    firstName?: string
    email?: string
    password?: string
  }
  isSubmitDisabled?: boolean
}

export default function SignupPage({ errors = {}, isSubmitDisabled = false }: SignupPageProps) {
  return (
    <div className="flex min-h-svh flex-col items-center">
      <Navbar>
        <Link to="/signin" className={buttonVariants({ variant: 'secondary' })}>
          {headerContent.signIn}
        </Link>
      </Navbar>
      <main className="flex w-full flex-1 flex-col items-center px-4 pt-12 pb-8 md:pt-[218px]">
        <AuthCard
          title={signupContent.title}
          footer={
            <>
              {signupContent.footerText}
              <Link to="/signin" className="text-primary">
                {signupContent.footerLink}
              </Link>
            </>
          }
        >
          <form noValidate className="flex w-full flex-col gap-8">
            <TextField
              id="signup-first-name"
              name="firstName"
              label={signupContent.firstNameLabel}
              autoComplete="given-name"
              error={errors.firstName}
            />
            <TextField
              id="signup-email"
              name="email"
              type="email"
              label={signupContent.emailLabel}
              placeholder={signupContent.emailPlaceholder}
              autoComplete="email"
              error={errors.email}
            />
            <TextField
              id="signup-password"
              name="password"
              type="password"
              label={signupContent.passwordLabel}
              autoComplete="new-password"
              error={errors.password}
            />
            <Button variant="large" type="submit" disabled={isSubmitDisabled}>
              {signupContent.submit}
            </Button>
          </form>
        </AuthCard>
      </main>
      <SiteFooter />
    </div>
  )
}
