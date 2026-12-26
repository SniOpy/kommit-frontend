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

## Limites

- **20 minutes au maximum**, du lancement de `/run-qa` à l'heure de fin du rapport. Noter l'heure de début en tout premier avec `date -u +%Y-%m-%dT%H:%M:%SZ` (elle sert aussi à la suppression des comptes).
- Relancer `date` avant chaque lancement d'e2e et chaque cas de la passe 2. **À 18 minutes, ne plus rien lancer** : finir le rapport avec ce qui est testé, et lister dans le bilan ce qui ne l'a pas été.
- Borner chaque lancement d'e2e au temps restant avant 18 minutes, avec `--global-timeout=<millisecondes>`.
- **Passe 2 : 15 cas au maximum, au moins 1 par zone de l'app.** Les zones sont les routes déclarées dans `src/App.tsx` : couvrir chacune 1 fois avant d'en approfondir une.

## Garde-fou : les tests e2e existants

- **Créer de nouveaux fichiers sous `e2e/` est permis, modifier ou supprimer un fichier existant ne l'est pas.** Ça vaut aussi pour les subagents.
- Un test existant qui échoue alors que l'app fonctionne (faux négatif) est **signalé dans le rapport**, jamais corrigé : l'utilisateur le corrigera.
- Le hook `guard-e2e.mjs` refuse ces modifications. Ne pas chercher à contourner un refus.
- Pendant le QA, lancer les e2e avec `pnpm test:e2e:qa:*` seul (sans `;`, `|` ni redirection), lire les tests avec Read et les écrire avec Write : le hook refuse les autres commandes Bash qui touchent `e2e/`.

## Garde-fou : le code de prod

- **Ne jamais modifier le code de prod de l'app** (`src/`, `index.html`, `public/`, config de build), ni celui du backend. Le QA constate et rapporte : un bug va dans le rapport, sans correction, même évidente.
- Aucun hook ne le bloque, pour que l'utilisateur puisse corriger pendant la session. Un correctif qu'**il demande explicitement** n'est pas visé.
- **Chaque subagent lancé par le workflow reçoit cette consigne** dans son prompt, et tout agent écrit pour `/run-qa` la porte dans son fichier : « Tu ne modifies jamais le code de prod de l'app : tu constates et tu rapportes. »

## 1. Lire les liens

- Lancer `pnpm qa:urls` : il affiche `QA_BASE_URL` (frontend) et `VITE_API_URL` (backend). Ne jamais ouvrir `.env.qa` autrement.
- S'il échoue (fichier absent, URL manquante ou locale), **s'arrêter**, rapporter son message et demander à l'utilisateur de créer ou corriger `.env.qa` à partir de `.env.qa.example`. Ne pas le faire à sa place.
- Tester uniquement les liens déployés, **jamais `localhost`**. Lancer les e2e avec les seuls scripts `test:e2e:qa:*` : les autres visent `localhost`.

## 2. Choisir l'US

- Lire sur le board les tickets dont `Agile Statut` vaut `TO TEST` (data source `ab68c0fe-6f9b-8304-81ac-07f53aa405b3`).
- Les regrouper par la propriété `US`. Signaler les tickets sans `US`, sans les proposer.
- Demander à l'utilisateur quelle US tester, en listant les tickets de chacune. **1 seule US par session.** Poser la question même s'il n'y en a qu'une.
- Si aucun ticket `TO TEST` n'a d'`US`, le dire et s'arrêter.

## 3. Passe 1 : rejouer les e2e existants

- Lancer `pnpm test:e2e:qa:seq --global-timeout=<ms>` : tous les tests sous `e2e/`, 1 par 1, sur le frontend déployé en DEV. En parallèle, des tests échouent qui passent 1 par 1.
- Un code de sortie non nul veut dire qu'il y a des KO : le rapport se remplit quand même.
- Reporter **chaque test** dans le tableau de la passe 1, ✅ ou ❌, avec sa capture `test-results/<test>/test-finished-1.png` ou `test-failed-1.png`, copiée dans `captures/`.
- Pour un KO, noter l'erreur affichée par Playwright (attendu, obtenu, code HTTP) sans chercher à la corriger.

## 4. Passe 1 : écrire les e2e manquants

- Lire le contenu des tickets de l'US choisie : leurs règles métier sont la source de vérité, pas le ticket d'US.
- Pour chaque règle, chercher un test sous `e2e/` qui vérifie **ce qu'elle exige**. Un titre proche ne suffit pas : lire les assertions.
- Une règle non couverte reçoit un test **si un utilisateur peut la déclencher depuis l'app**. Sinon, la lister dans le bilan comme non testée, avec la raison.
- Écrire les tests dans un **nouveau fichier** `e2e/qa<Domaine>.test.ts`, 1 test par règle, titre préfixé par `<ticket> <règle>`. Réutiliser `e2e/support/` sans le modifier, avec des comptes en `@test.dev`.
- L'assertion vient de la règle, **jamais du comportement observé** : un test qui échoue parce que l'app ne respecte pas la règle est un KO. Corriger un nouveau test n'est permis que s'il est faux (libellé, sélecteur), sans affaiblir ce qu'il vérifie.
- Lancer les seuls nouveaux fichiers : `pnpm test:e2e:qa:seq <fichiers> --global-timeout=<ms>`, puis les reporter dans le tableau de la passe 1 comme les autres.
- Les nouveaux fichiers restent non commités, l'utilisateur les relit.

## 5. Passe 1 : verdict

- **Finir tous les tests de la passe 1** (existants et nouveaux), même après un KO.
- **Au moins 1 ❌** : **ne pas lancer la passe 2**. Terminer le rapport (bilan « non déployable », passe 2 « non lancée : KO en passe 1 »), puis supprimer les comptes de test.
- **0 ❌** : la passe 1 est réussie, passer à la passe 2.
- Dans tous les cas, les résultats de la passe 1 sont dans le rapport avant de continuer.
- Un test non lancé faute de temps n'est pas un ✅ : avec la limite des 20 minutes, la passe 1 n'est pas réussie et la passe 2 n'est pas lancée.

## 6. Passe 2 : explorer les cas tordus

- Seulement si la passe 1 est réussie. Explorer `QA_BASE_URL` avec le **MCP Playwright** (serveur `playwright` de `.mcp.json`). S'il n'est pas disponible, le noter dans le bilan comme raison de la passe non lancée.
- Chercher ce qu'**aucune règle métier ne prévoit**, sans rejouer les cas de la passe 1. Pistes : saisies extrêmes (très long, emoji, espaces, HTML), double clic et double envoi, bouton retour, rechargement en cours de requête, 2 onglets, URL tapée à la main ou inconnue, petit écran, navigation au clavier.
- Avant d'explorer, lister les cas prévus avec leur zone, dans les limites ci-dessus, les plus risqués d'abord après 1 cas par zone.
- Pour chaque cas : le jouer, noter ✅ ou ❌, et prendre la capture avec `browser_take_screenshot` en donnant `filename: "<dossier du rapport>/captures/<cas>.png"`. Regarder aussi `browser_console_messages` et les réponses en erreur de `browser_network_requests`.
- Sans règle pour trancher, c'est un ❌ quand l'utilisateur est bloqué, induit en erreur, ou perd sa saisie.
- Les comptes créés pendant l'exploration sont en `@test.dev`.

## 7. Passe 2 : verdict

- **Au moins 1 ❌** : **continuer l'exploration** jusqu'au dernier cas prévu, dans les limites ci-dessus. Un KO n'arrête pas la passe.
- **0 ❌** : la passe 2 est réussie ✅.
- Dans tous les cas, ses résultats vont dans le rapport : tableau de la passe 2, KO rangés par gravité, bilan. Terminer ensuite par la suppression des comptes de test.

## Rapport QA

Un dossier par session : `qa-reports/<US>-<AAAA-MM-JJ-HHhMM>/`, avec `rapport.md` et les captures dans `captures/`. Créer le rapport au début et le remplir au fil des tests, pour qu'il reste exploitable si la session s'arrête.

- **Chaque test a sa capture**, OK comme KO. Pour les e2e, copier celles de `test-results/` après chaque lancement : le suivant les efface.
- **Gravité d'un KO**, choisie sans demander (l'utilisateur la corrige à la relecture) :
  - ⛔ bloquant : une règle métier n'est pas respectée, un parcours est impossible, ou des données sont exposées ou perdues ;
  - ⚠️ non bloquant : un défaut réel, mais le parcours reste possible ;
  - 💡 amélioration : rien n'est cassé.
- Un tableau de gravité sans KO est gardé, avec la mention « Aucun ».

Gabarit de `rapport.md` :

```markdown
# Rapport QA : <US> (<tickets>)

Début : <date et heure> · Fin : <date et heure>

## Bilan

<verdict : déployable ou non>. Passe 1 : <n> ✅, <n> ❌. Passe 2 : <n> ✅, <n> ❌, ou « non lancée » avec la raison.

## KO par gravité

### ⛔ Bloquant pour le déploiement

| Test | Attendu | Obtenu | Capture |
| --- | --- | --- | --- |

### ⚠️ Non bloquant pour le déploiement

| Test | Attendu | Obtenu | Capture |
| --- | --- | --- | --- |

### 💡 Amélioration optionnelle

| Test | Constat | Proposition | Capture |
| --- | --- | --- | --- |

## Passe 1 : cas simples

| Résultat | Test | Règle métier | Capture |
| --- | --- | --- | --- |

## Passe 2 : cas tordus

| Résultat | Test | Zone | Capture |
| --- | --- | --- | --- |
```

## Suppression des comptes de test

À la toute fin, une fois le rapport écrit, y compris après un arrêt à 20 minutes.

- Tout compte créé pendant le QA a un email en `@test.dev`, sinon il ne sera pas supprimé.
- `pnpm qa:cleanup <début de session ISO>` liste les comptes `@test.dev` créés depuis le début. La base est partagée avec le local : montrer la liste à l'utilisateur et **attendre sa confirmation**.
- Après confirmation, `pnpm qa:cleanup <début> --delete <emails confirmés>`.
- Sans confirmation ou en cas d'échec, noter dans le bilan les comptes restés en base.
