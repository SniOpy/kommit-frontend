import { describe, expect, it } from 'vitest'
import { arrivalToastMessage } from '@/logic/auth/arrivalToast/arrivalToast'

describe('arrivalToastMessage — RM3, RM4 message du toast d’arrivée selon la page d’origine', () => {
  const firstName = 'Marc'

  it('après un signup, souhaite la bienvenue avec le prénom', () => {
    expect(arrivalToastMessage('signup', firstName)).toBe('Bienvenue Marc, ton compte est créé.')
  })

  it('après un signin, salue le retour avec le prénom, sans point final', () => {
    expect(arrivalToastMessage('signin', firstName)).toBe('Content de te revoir, Marc')
  })

  it('sans origine connue, ne renvoie aucun message', () => {
    const noOrigin = null

    expect(arrivalToastMessage(noOrigin, firstName)).toBeNull()
  })
})
