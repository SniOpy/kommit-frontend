import { describe, expect, it } from 'vitest'
import { isSigninSubmitDisabled, isSignupSubmitDisabled } from '@/logic/auth/submit/submit'
import type { SigninValues, SignupValues } from '@/logic/auth/validation/validation'

const isIdle = false
const isPending = true

describe('isSigninSubmitDisabled — RM32 bouton « Me connecter » grisé si le mot de passe est vide', () => {
  it('est désactivé quand les 2 champs sont vides', () => {
    const emptyValues: SigninValues = { email: '', password: '' }

    expect(isSigninSubmitDisabled(emptyValues, isIdle)).toBe(true)
  })

  it('est désactivé quand seul le mot de passe est vide', () => {
    const valuesWithoutPassword: SigninValues = { email: 'marc@kommit.dev', password: '' }

    expect(isSigninSubmitDisabled(valuesWithoutPassword, isIdle)).toBe(true)
  })

  it('est actif quand seul l’email est vide, le backend répond alors INVALID_EMAIL', () => {
    const valuesWithoutEmail: SigninValues = { email: '', password: 'motdepasse' }

    expect(isSigninSubmitDisabled(valuesWithoutEmail, isIdle)).toBe(false)
  })

  it('est actif quand l’email ne contient que des espaces', () => {
    const valuesWithBlankEmail: SigninValues = { email: '   ', password: 'motdepasse' }

    expect(isSigninSubmitDisabled(valuesWithBlankEmail, isIdle)).toBe(false)
  })

  it('est actif quand le mot de passe ne contient que des espaces (pris tel quel)', () => {
    const valuesWithSpacesPassword: SigninValues = { email: 'marc@kommit.dev', password: '   ' }

    expect(isSigninSubmitDisabled(valuesWithSpacesPassword, isIdle)).toBe(false)
  })

  it('est actif quand les 2 champs sont remplis', () => {
    const filledValues: SigninValues = { email: 'marc@kommit.dev', password: 'motdepasse' }

    expect(isSigninSubmitDisabled(filledValues, isIdle)).toBe(false)
  })

  it('est actif même si l’email est mal formé et le mot de passe court (aucun format au signin, RM20)', () => {
    const malformedValues: SigninValues = { email: 'marc', password: 'abc' }

    expect(isSigninSubmitDisabled(malformedValues, isIdle)).toBe(false)
  })
})

describe('isSignupSubmitDisabled — RM33 bouton « Créer un compte » grisé si un champ requis est vide', () => {
  const filledValues: SignupValues = { firstName: 'Marc', email: 'marc@kommit.dev', password: 'motdepasse' }

  it('est désactivé quand les 3 champs sont vides', () => {
    const emptyValues: SignupValues = { firstName: '', email: '', password: '' }

    expect(isSignupSubmitDisabled(emptyValues, isIdle)).toBe(true)
  })

  it('est désactivé quand le prénom est vide', () => {
    const valuesWithoutFirstName: SignupValues = { ...filledValues, firstName: '' }

    expect(isSignupSubmitDisabled(valuesWithoutFirstName, isIdle)).toBe(true)
  })

  it('est désactivé quand le prénom ne contient que des espaces', () => {
    const valuesWithBlankFirstName: SignupValues = { ...filledValues, firstName: '   ' }

    expect(isSignupSubmitDisabled(valuesWithBlankFirstName, isIdle)).toBe(true)
  })

  it('est désactivé quand l’email est vide', () => {
    const valuesWithoutEmail: SignupValues = { ...filledValues, email: '' }

    expect(isSignupSubmitDisabled(valuesWithoutEmail, isIdle)).toBe(true)
  })

  it('est désactivé quand l’email ne contient que des espaces', () => {
    const valuesWithBlankEmail: SignupValues = { ...filledValues, email: '   ' }

    expect(isSignupSubmitDisabled(valuesWithBlankEmail, isIdle)).toBe(true)
  })

  it('est actif quand le mot de passe ne contient que des espaces (pris tel quel)', () => {
    const valuesWithSpacesPassword: SignupValues = { ...filledValues, password: '   ' }

    expect(isSignupSubmitDisabled(valuesWithSpacesPassword, isIdle)).toBe(false)
  })

  it('est désactivé quand le mot de passe est vide', () => {
    const valuesWithoutPassword: SignupValues = { ...filledValues, password: '' }

    expect(isSignupSubmitDisabled(valuesWithoutPassword, isIdle)).toBe(true)
  })

  it('est actif quand les 3 champs sont remplis', () => {
    expect(isSignupSubmitDisabled(filledValues, isIdle)).toBe(false)
  })

  it('est actif avec un prénom entouré d’espaces mais non vide', () => {
    const valuesWithPaddedFirstName: SignupValues = { ...filledValues, firstName: '  Marc  ' }

    expect(isSignupSubmitDisabled(valuesWithPaddedFirstName, isIdle)).toBe(false)
  })

  it('reste actif avec des champs remplis mais invalides (la validation à la soumission coexiste, RM33)', () => {
    const filledButInvalidValues: SignupValues = { firstName: 'Marc', email: 'marc', password: 'abc' }

    expect(isSignupSubmitDisabled(filledButInvalidValues, isIdle)).toBe(false)
  })
})

describe('RM17 — bouton désactivé pendant un appel signin/signup en cours', () => {
  it('désactive « Me connecter » pendant l’appel, champs remplis', () => {
    const filledSigninValues: SigninValues = { email: 'marc@kommit.dev', password: 'motdepasse' }

    expect(isSigninSubmitDisabled(filledSigninValues, isPending)).toBe(true)
  })

  it('désactive « Créer un compte » pendant l’appel, champs remplis', () => {
    const filledSignupValues: SignupValues = { firstName: 'Marc', email: 'marc@kommit.dev', password: 'motdepasse' }

    expect(isSignupSubmitDisabled(filledSignupValues, isPending)).toBe(true)
  })
})
