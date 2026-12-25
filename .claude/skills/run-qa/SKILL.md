---
name: run-qa
description: Lance le QA testing complet d'une US sur le frontend déployé en DEV et rend un rapport QA. Utiliser quand l'utilisateur tape /run-qa.
disable-model-invocation: true
---

# Run QA

## Entrée

- Les **tickets de la colonne « TO TEST »** du board, regroupés par US. L'utilisateur choisit 1 seule US par session.
- Le fichier **`.env.qa`**, qui contient les liens déployés.

## Sortie

- Un **rapport QA**, dans un fichier du repo.

---

## 1. Lire les liens

- Lancer `pnpm qa:urls` : il affiche `QA_BASE_URL` (frontend) et `VITE_API_URL` (backend). Ne jamais ouvrir `.env.qa` autrement.
- S'il échoue (fichier absent, URL manquante ou locale), **s'arrêter**, rapporter son message et demander à l'utilisateur de créer ou corriger `.env.qa` à partir de `.env.qa.example`. Ne pas le faire à sa place.
- Tester uniquement les liens déployés, **jamais `localhost`**. Lancer les e2e avec les seuls scripts `test:e2e:qa:*` : les autres visent `localhost`.

## 2. Choisir l'US

- Lire sur le board les tickets dont `Agile Statut` vaut `TO TEST` (data source `ab68c0fe-6f9b-8304-81ac-07f53aa405b3`).
- Les regrouper par la propriété `US`. Signaler les tickets sans `US`, sans les proposer.
- Demander à l'utilisateur quelle US tester, en listant les tickets de chacune. **1 seule US par session.** Poser la question même s'il n'y en a qu'une.
- Si aucun ticket `TO TEST` n'a d'`US`, le dire et s'arrêter.
