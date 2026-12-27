import { describe, expect, it } from 'vitest'
import { composeMemberTitle } from '@/logic/auth/greeting/greeting'
import type { SessionUser } from '@/types/apiContract'

describe('composeMemberTitle — RM2 titre de l’accueil connecté', () => {
  const marc: SessionUser = { id: 'user-1', name: 'Marc', email: 'marc@kommit.dev' }

  it('compose « Qu\'as-tu fait de beau aujourd\'hui, {prénom} ? » avec le name de la session', () => {
    const memberTitle = composeMemberTitle(marc)

    expect(`${memberTitle.start}${memberTitle.highlight}`).toBe("Qu'as-tu fait de beau aujourd'hui, Marc ?")
  })

  it('met le prénom et le point d’interrogation dans la partie mise en avant', () => {
    const memberTitle = composeMemberTitle(marc)

    expect(memberTitle.highlight).toBe('Marc ?')
  })

  it('reprend le name tel quel, sans le transformer', () => {
    const userWithComposedName: SessionUser = { id: 'user-2', name: 'Jean-Éric', email: 'je@kommit.dev' }

    const memberTitle = composeMemberTitle(userWithComposedName)

    expect(memberTitle.highlight).toBe('Jean-Éric ?')
  })
})
