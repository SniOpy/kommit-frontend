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
