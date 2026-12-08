import { describe, expect, it } from 'vitest'
import { signupContent } from '@/data/auth'
import {
  validateSignin,
  validateSignup,
  type SigninValues,
  type SignupValues,
} from '@/logic/auth/validation/validation'

const validSignupValues: SignupValues = {
  firstName: 'Marc',
  email: 'marc@kommit.dev',
  password: 'motdepasse',
}

describe('validateSignup — RM10, RM11, RM20 critères de validation au signup', () => {
  it('ne renvoie aucune erreur quand les 3 critères sont respectés', () => {
    expect(validateSignup(validSignupValues)).toEqual({})
  })

  describe('prénom trimé non vide', () => {
    it('signale un prénom vide', () => {
      const valuesWithEmptyFirstName: SignupValues = { ...validSignupValues, firstName: '' }

      expect(validateSignup(valuesWithEmptyFirstName)).toEqual({ firstName: signupContent.firstNameRequired })
    })

    it('signale un prénom composé uniquement d’espaces', () => {
      const valuesWithBlankFirstName: SignupValues = { ...validSignupValues, firstName: '   ' }

      expect(validateSignup(valuesWithBlankFirstName)).toEqual({ firstName: signupContent.firstNameRequired })
    })

    it('accepte un prénom entouré d’espaces', () => {
      const valuesWithPaddedFirstName: SignupValues = { ...validSignupValues, firstName: '  Marc  ' }

      expect(validateSignup(valuesWithPaddedFirstName)).toEqual({})
    })
  })

  describe('email bien formé, après trim', () => {
    it('signale un email vide', () => {
      const valuesWithEmptyEmail: SignupValues = { ...validSignupValues, email: '' }

      expect(validateSignup(valuesWithEmptyEmail)).toEqual({ email: signupContent.emailInvalid })
    })

    it('signale un email composé uniquement d’espaces', () => {
      const valuesWithBlankEmail: SignupValues = { ...validSignupValues, email: '   ' }

      expect(validateSignup(valuesWithBlankEmail)).toEqual({ email: signupContent.emailInvalid })
    })

    it('signale un email sans @', () => {
      const valuesWithoutAt: SignupValues = { ...validSignupValues, email: 'marc.kommit.dev' }

      expect(validateSignup(valuesWithoutAt)).toEqual({ email: signupContent.emailInvalid })
    })

    it('signale un email sans domaine', () => {
      const valuesWithoutDomain: SignupValues = { ...validSignupValues, email: 'marc@' }

      expect(validateSignup(valuesWithoutDomain)).toEqual({ email: signupContent.emailInvalid })
    })

    it('signale un email sans partie locale', () => {
      const valuesWithoutLocalPart: SignupValues = { ...validSignupValues, email: '@kommit.dev' }

      expect(validateSignup(valuesWithoutLocalPart)).toEqual({ email: signupContent.emailInvalid })
    })

    it('accepte un email bien formé entouré d’espaces', () => {
      const valuesWithPaddedEmail: SignupValues = { ...validSignupValues, email: '  marc@kommit.dev  ' }

      expect(validateSignup(valuesWithPaddedEmail)).toEqual({})
    })
  })

  describe('mot de passe d’au moins 8 caractères, pris tel quel', () => {
    it('signale un mot de passe de 7 caractères', () => {
      const sevenCharPassword = 'abcdefg'
      const valuesWithShortPassword: SignupValues = { ...validSignupValues, password: sevenCharPassword }

      expect(validateSignup(valuesWithShortPassword)).toEqual({ password: signupContent.passwordTooShort })
    })

    it('accepte un mot de passe d’exactement 8 caractères', () => {
      const eightCharPassword = 'abcdefgh'
      const valuesWithMinimalPassword: SignupValues = { ...validSignupValues, password: eightCharPassword }

      expect(validateSignup(valuesWithMinimalPassword)).toEqual({})
    })

    it('signale un mot de passe vide', () => {
      const valuesWithEmptyPassword: SignupValues = { ...validSignupValues, password: '' }

      expect(validateSignup(valuesWithEmptyPassword)).toEqual({ password: signupContent.passwordTooShort })
    })

    it('accepte un mot de passe de 8 espaces (pas de trim)', () => {
      const eightSpacesPassword = '        '
      const valuesWithSpacesPassword: SignupValues = { ...validSignupValues, password: eightSpacesPassword }

      expect(validateSignup(valuesWithSpacesPassword)).toEqual({})
    })

    it('accepte 7 caractères entourés de 2 espaces, soit 9 au total (pas de trim)', () => {
      const paddedSevenCharPassword = ' abcdefg '
      const valuesWithPaddedPassword: SignupValues = { ...validSignupValues, password: paddedSevenCharPassword }

      expect(validateSignup(valuesWithPaddedPassword)).toEqual({})
    })
  })

  it('signale les 3 champs en même temps quand aucun critère n’est respecté', () => {
    const invalidValues: SignupValues = { firstName: ' ', email: 'marc', password: 'abc' }

    expect(validateSignup(invalidValues)).toEqual({
      firstName: signupContent.firstNameRequired,
      email: signupContent.emailInvalid,
      password: signupContent.passwordTooShort,
    })
  })
})

describe('validateSignin — RM20 aucun contrôle de format au signin', () => {
  it('ne renvoie aucune erreur pour un email mal formé', () => {
    const valuesWithMalformedEmail: SigninValues = { email: 'marc', password: 'motdepasse' }

    expect(validateSignin(valuesWithMalformedEmail)).toEqual({})
  })

  it('ne renvoie aucune erreur pour un mot de passe de moins de 8 caractères', () => {
    const valuesWithShortPassword: SigninValues = { email: 'marc@kommit.dev', password: 'abc' }

    expect(validateSignin(valuesWithShortPassword)).toEqual({})
  })
})
