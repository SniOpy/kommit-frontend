export type SigninValues = {
  email: string
  password: string
}

export type SignupValues = {
  firstName: string
  email: string
  password: string
}

export type SignupErrors = Partial<Record<keyof SignupValues, string>>

export type SigninErrors = Record<string, never>

export function validateSignup(_values: SignupValues): SignupErrors {
  return undefined as never
}

export function validateSignin(_values: SigninValues): SigninErrors {
  return undefined as never
}
