import { describe, expect, it } from 'vitest'
import { placeApiError } from '@/logic/auth/error/error'
import type { ApiError } from '@/types/apiContract'

describe('placeApiError — RM9, RM13 erreur métier, message du serveur', () => {
  it('place EMAIL_ALREADY_EXISTS sous le champ Email', () => {
    const emailTakenError: ApiError = { code: 'EMAIL_ALREADY_EXISTS', message: 'Un compte avec cet email existe déjà' }

    expect(placeApiError(emailTakenError).target).toBe('email')
  })

  it('place INVALID_EMAIL sous le champ Email', () => {
    const invalidEmailError: ApiError = { code: 'INVALID_EMAIL', message: "L'adresse email n'est pas valide." }

    expect(placeApiError(invalidEmailError).target).toBe('email')
  })

  it('place INVALID_CREDENTIALS dans la zone générale du formulaire', () => {
    const badCredentialsError: ApiError = { code: 'INVALID_CREDENTIALS', message: 'Email ou mot de passe incorrect' }

    expect(placeApiError(badCredentialsError).target).toBe('form')
  })

  it('place VALIDATION_ERROR dans la zone générale du formulaire', () => {
    const validationError: ApiError = { code: 'VALIDATION_ERROR', message: 'Saisie invalide' }

    expect(placeApiError(validationError).target).toBe('form')
  })

  it('place INTERNAL_ERROR dans la zone générale du formulaire', () => {
    const internalError: ApiError = { code: 'INTERNAL_ERROR', message: 'Erreur serveur' }

    expect(placeApiError(internalError).target).toBe('form')
  })

  it('reprend tel quel le message du serveur pour EMAIL_ALREADY_EXISTS', () => {
    const serverMessage = 'Un compte avec cet email existe déjà'
    const emailTakenError: ApiError = { code: 'EMAIL_ALREADY_EXISTS', message: serverMessage }

    expect(placeApiError(emailTakenError)).toEqual({ target: 'email', message: serverMessage })
  })

  it('reprend tel quel le message générique du serveur pour INVALID_CREDENTIALS', () => {
    const genericServerMessage = 'Email ou mot de passe incorrect'
    const badCredentialsError: ApiError = { code: 'INVALID_CREDENTIALS', message: genericServerMessage }

    expect(placeApiError(badCredentialsError)).toEqual({ target: 'form', message: genericServerMessage })
  })
})
