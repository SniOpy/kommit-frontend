# Inventaire de tests : KOM-07 (Authentification · frontend)

Source : ticket Notion KOM-07 (version du 2026-12-08). Doctrine appliquée : `.claude/docs/testing-strategy.md`. Codes d'erreur lus dans `src/types/apiContract.ts`.

Paquets et ordre repris du ticket.

### 1. Page d'accueil

| RM | Ce qu'on vérifie | Testable unitaire ? | Pourquoi | Comment |
|---|---|---|---|---|
| RM1 | Un visiteur sans session voit l'accueil non connecté : message d'accueil, boutons « Se connecter » et « Créer un compte » dans le header | 🔴 | La seule décision à nous est `session === null` → état visiteur, un test d'un null-check. Ce qui peut casser : la vraie réponse de session de Better Auth sans cookie, et le rendu. Le contenu est statique (`src/data/home.ts`), on ne le teste pas | Manuel (smoke navigateur) |
| RM2 | Un utilisateur connecté voit « Quoi de neuf aujourd'hui, {prénom} ? » sur l'accueil | 🟠 | Tranche à nous : composer le titre à partir de `SessionUser.name`. Tranche réelle : que la vraie session renvoie bien `name` et que l'accueil bascule en état connecté | Unitaire (composition du titre) + smoke manuel (se connecter, lire le prénom dans le titre) |
| RM15 | Le lien « Soufiane » du footer ouvre le portfolio dans un nouvel onglet | 🔴 | Ouvrir un nouvel onglet est un comportement du navigateur (`target="_blank"`), aucune logique à nous | Manuel (smoke navigateur) |

### 2. Navigation entre les pages

| RM | Ce qu'on vérifie | Testable unitaire ? | Pourquoi | Comment |
|---|---|---|---|---|
| RM6 | Clic sur « Créer un compte » → page de signup | 🔴 | Navigation réelle, assurée par React Router et le navigateur | Manuel (smoke navigateur) |
| RM7 | Clic sur « Se connecter » → page de signin | 🔴 | Navigation réelle, assurée par React Router et le navigateur | Manuel (smoke navigateur) |

### 3. Formulaire d'authentification

| RM | Ce qu'on vérifie | Testable unitaire ? | Pourquoi | Comment |
|---|---|---|---|---|
| RM32 | Le bouton « Me connecter » est désactivé tant que le mot de passe est vide (un email vide part au backend, qui répond INVALID_EMAIL, affiché sous le champ) | 🟢 | Décision d'état calculable depuis les valeurs des champs. Qu'un bouton désactivé n'envoie pas de requête relève du navigateur, couvert par le smoke de RM16 | Unitaire, test-first |
| RM33 | Le bouton « Créer un compte » est désactivé tant que prénom, email ou mot de passe est vide ; un prénom fait d'espaces compte comme vide | 🟢 | Décision d'état + trim, pur calcul sur les valeurs des champs | Unitaire, test-first |
| RM10, RM11, RM20 | Au signup : prénom trimé non vide, email bien formé, mot de passe ≥ 8 caractères. Au signin : aucun contrôle de format | 🟢 | Validation client, à nous. Les cas signin (aucune erreur de format renvoyée) se testent aussi en unitaire | Unitaire, test-first |
| RM30 | Au signup, les erreurs de format n'apparaissent qu'après la 1re soumission, puis se mettent à jour à chaque saisie | 🔴 | Le moment d'affichage des erreurs est assuré par react-hook-form (`mode: 'onSubmit'` + `reValidateMode: 'onChange'`), pas par du code à nous. Tester ce réglage en unitaire reviendrait à tester la librairie | Manuel (smoke navigateur) |
| RM17 | Pendant un appel signin/signup, le bouton est désactivé, son libellé remplacé par un spinner, avec « Connexion en cours » / « Création du compte en cours » en aria | 🟠 | Tranche à nous : la décision « bouton désactivé si requête en vol ». Tranche réelle : l'état « en vol » vient de TanStack Query et d'un vrai appel, le spinner et le libellé aria sont du rendu | Unitaire (état du bouton selon « en vol ») + smoke manuel (réseau ralenti, observer spinner et bouton désactivé pendant l'appel) |
| RM16 | Un double-clic sur le bouton n'envoie qu'une requête | 🔴 | Repose sur le timing réel du navigateur et de React (le 2e clic arrive-t-il avant que le bouton passe désactivé ?). Un test unitaire ne peut pas le reproduire | Manuel (smoke navigateur, onglet Réseau : une seule requête) |
| RM9, RM13 | Sur une erreur métier, le front affiche tel quel le `message` de l'`ApiError`, sous le champ Email pour `EMAIL_ALREADY_EXISTS`, dans la zone générale du formulaire pour les autres codes (dont `INVALID_CREDENTIALS`, au message générique) | 🟠 | Tranche à nous : choisir l'emplacement d'après le `code` (répartition décidée dans le contrat, codes présents dans `apiContract.ts`). Tranche réelle : le texte et son caractère générique sont décidés par le backend, et le vrai code renvoyé par l'API n'est confirmé que par le smoke | Unitaire (code → emplacement) + smoke manuel (signup avec un email déjà pris : message sous le champ Email ; signin avec un mauvais mot de passe : message dans la zone générale) |
| RM8, RM12 | Après un signup ou un signin réussi, retour à l'accueil en état connecté | 🔴 | Dépend de la vraie création de session (Better Auth), du cookie joint grâce à `credentials: 'include'` (contrainte technique du ticket) et de la navigation réelle. Rien de calculable chez nous | Manuel (smoke navigateur) |

### 4. Le toast d'arrivée

| RM | Ce qu'on vérifie | Testable unitaire ? | Pourquoi | Comment |
|---|---|---|---|---|
| RM3, RM4 | À l'arrivée sur l'accueil, le toast dit « Bienvenue {prénom}, ton compte est créé. » après un signup, « Content de te revoir, {prénom} » (sans point final) après un signin | 🟠 | Tranche à nous : choisir le message à partir de l'origine (signup / signin / aucune) et du prénom. Tranche réelle : le transport de l'origine jusqu'à l'accueil (contrainte technique : le serveur ne la fournit pas) et l'affichage du toast par Sonner | Unitaire (choix du message selon l'origine) + smoke manuel (signup puis signin, lire le toast) |
| RM24, RM25 | Pas de toast après un rechargement ou un « retour » navigateur, ni à l'ouverture directe de l'accueil avec une session persistée | 🔴 | Le cas « origine absente → pas de toast » est déjà couvert par l'unitaire de RM3/RM4. Ce que cette RM vérifie, c'est que l'origine est bien effacée après usage : si elle survit dans l'historique du navigateur (état de navigation restauré au rechargement ou au retour), la RM échoue alors que notre fonction de choix est correcte | Manuel (smoke navigateur) |

### 5. Sign out et fin de session

| RM | Ce qu'on vérifie | Testable unitaire ? | Pourquoi | Comment |
|---|---|---|---|---|
| RM5 | Clic sur « Déconnexion » : session fermée, accueil repassé en non connecté, sans modale ni toast | 🔴 | La fermeture de session est faite par l'API, le retour à l'état visiteur dépend de la vraie réponse de session. L'absence de modale et de toast s'observe à l'écran | Manuel (smoke navigateur) |
| RM31 | Session expirée : au chargement suivant, accueil non connecté, sans message | 🔴 | L'expiration est décidée par le backend et le cookie. Le smoke simule l'expiration en supprimant le cookie de session dans les outils du navigateur | Manuel (smoke navigateur) |

## Récap

**Test unitaire automatisé (→ `unit-test-writer`)**
- RM32 : état du bouton « Me connecter »
- RM33 : état du bouton « Créer un compte », prénom trimé
- RM10, RM11, RM20 : critères de validation signup, aucun format au signin

**Couverture partielle 🟠 (unitaire + smoke manuel)**
- RM2 : unitaire sur la composition du titre ; smoke : se connecter et lire « Quoi de neuf aujourd'hui, {prénom} ? » sur l'accueil
- RM17 : unitaire sur l'état du bouton quand une requête est en vol ; smoke : réseau ralenti, soumettre, observer le spinner et le bouton désactivé pendant l'appel
- RM9, RM13 : unitaire sur l'emplacement du message selon le code ; smoke : signup avec un email déjà pris (message du serveur sous le champ Email), signin avec un mauvais mot de passe (message générique dans la zone générale)
- RM3, RM4 : unitaire sur le choix du message selon l'origine ; smoke : créer un compte puis lire le toast de bienvenue, se connecter puis lire le toast de retour

**Vérification manuelle (→ `smoke-test-writer`)**
- RM1 : accueil visiteur
- RM15 : lien portfolio en nouvel onglet
- RM6, RM7 : navigation vers signup / signin
- RM30 : pas d'erreur avant la 1re soumission, puis mise à jour des erreurs pendant la saisie
- RM16 : double-clic, une seule requête
- RM8, RM12 : succès signup / signin → accueil connecté
- RM24, RM25 : pas de toast au rechargement, au retour, à l'ouverture directe
- RM5 : déconnexion silencieuse
- RM31 : session expirée silencieuse
