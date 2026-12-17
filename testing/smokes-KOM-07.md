# Smokes : KOM-07 (Authentification · frontend)

Scénarios écrits **avant** l'implémentation (test-first), à partir de `testing/inventaire-KOM-07.md`. Après le code, `e2e-test-writer` transcrit chaque scénario en un e2e Playwright (dossier `e2e/`). Format : `.claude/docs/testing-strategy.md`, section « Format des smokes ».

Sections et ordre repris de l'inventaire. Les RM 🟢 figurent dans les tableaux récap mais n'ont pas de scénario (couvertes en unitaire).

## Préconditions communes

- **Serveurs** : front lancé (`pnpm dev`, http://localhost:5173), backend lancé (http://localhost:3000) sur une base de dev.
- **Compte existant** (créé une fois avant la série) : prénom « Marc », email « marc@test.dev », mot de passe « motdepasse123 ».
- **Email neuf** : pour les scénarios de création de compte, utiliser une adresse jamais utilisée, par exemple « lea+<horodatage>@test.dev ».
- **Visiteur sans session** : fenêtre de navigation privée neuve, ou cookies de localhost supprimés.

## Libellés attendus

Tirés de `src/data/` (`home.ts`, `auth.ts`, `layout.ts`) et du code des pages. Si un libellé du code diffère de celui écrit ici, le smoke échoue à l'étape qui le cite : soit le code s'est écarté de la maquette, soit ce fichier est à mettre à jour.

- Les champs du signup s'affichent « Prénom* », « Email* », « Mot de passe* ». Les scénarios les désignent sans l'astérisque (« Prénom », « Email », « Mot de passe »).
- Les « boutons » du header de l'accueil (« Se connecter », « Créer un compte ») sont des liens stylés en bouton : à la transcription, ils se ciblent par le rôle lien.
- Erreurs de format du signup (RM30, textes fixés par l'utilisateur) : « Le prénom est requis. », « L'email n'est pas valide. », « Le mot de passe doit contenir au moins 8 caractères. ». Seul le 3e est aujourd'hui dans `src/data/auth.ts`.
- Messages serveur : « Un compte avec cet email existe déjà » (`EMAIL_ALREADY_EXISTS`, contrat `src/types/apiContract.ts`) et « Email ou mot de passe incorrect. » (`INVALID_CREDENTIALS`, texte non figé dans le contrat, repris de `kommit-backend/src/services/auth/authErrors/authErrors.ts`).

---

## 1. Page d'accueil

| RM | Inventaire | Ce qu'on vérifie | Scénario |
|---|---|---|---|
| RM1 | 🔴 | Un visiteur sans session voit l'accueil non connecté | SM-1 |
| RM2 | 🟠 | Un utilisateur connecté voit « Quoi de neuf aujourd'hui, {prénom} ? » | SM-2 (complément smoke) |
| RM15 | 🔴 | Le lien « Soufiane » du footer ouvre le portfolio dans un nouvel onglet | SM-3 |

### SM-1 : RM1, accueil visiteur non connecté

> ✅ **Ce qu'on vérifie :**
> - Sans session, l'accueil affiche le message d'accueil visiteur et les boutons « Se connecter » / « Créer un compte » dans le header.
> - Smoke parce que ce qui peut casser est la vraie réponse de session de Better Auth sans cookie, et le rendu, pas une logique à nous.

Précondition : visiteur sans session.

1. Ouvrir http://localhost:5173/.

Attendu : le titre « Prêt(e) pour ton daily standup ? » et le sous-titre « Track tes résultats pour que les jours ne se ressemblent pas. » s'affichent ; le header contient « Se connecter » et « Créer un compte » ; aucun bouton « Se déconnecter ».

- [ ] Vérifié

---

### SM-2 : RM2, titre personnalisé une fois connecté

> ✅ **Ce qu'on vérifie :**
> - Après connexion, le titre de l'accueil contient le prénom renvoyé par la session.
> - Complément smoke : la composition du titre est testée en unitaire ; ici on vérifie que la vraie session renvoie bien `name` et que l'accueil bascule en état connecté.

Précondition : visiteur sans session, compte « Marc » existant, page /signin ouverte.

1. Saisir « marc@test.dev » dans le champ « Email ».
2. Saisir « motdepasse123 » dans le champ « Mot de passe ».
3. Cliquer sur le bouton « Me connecter ».

Attendu : on arrive sur /, le titre affiche « Quoi de neuf aujourd'hui, Marc ? » et le sous-titre « Renseigne ton daily du jour ci-dessous. ».

- [ ] Vérifié

---

### SM-3 : RM15, lien portfolio dans un nouvel onglet

> ✅ **Ce qu'on vérifie :**
> - Le lien « Soufiane » du footer ouvre https://soufiane.madapes-agency.com dans un nouvel onglet.
> - Smoke parce que l'ouverture d'un onglet est un comportement du navigateur (`target="_blank"`), sans logique à nous.

Précondition : page / ouverte (session indifférente).

1. Cliquer sur le lien « Soufiane » dans le footer.

Attendu : un nouvel onglet s'ouvre sur https://soufiane.madapes-agency.com ; l'onglet Kommit reste ouvert sur /.

- [ ] Vérifié

---

## 2. Navigation entre les pages

| RM | Inventaire | Ce qu'on vérifie | Scénario |
|---|---|---|---|
| RM6 | 🔴 | Clic sur « Créer un compte » → page de signup | SM-4 |
| RM7 | 🔴 | Clic sur « Se connecter » → page de signin | SM-5 |

### SM-4 : RM6, vers la page de signup

> ✅ **Ce qu'on vérifie :**
> - Le bouton « Créer un compte » du header mène à la page de création de compte.
> - Smoke parce que la navigation est assurée par React Router et le navigateur.

Précondition : visiteur sans session, page / ouverte.

1. Cliquer sur le bouton « Créer un compte » du header.

Attendu : l'URL devient /signup, le titre « Créer un compte » s'affiche avec les champs « Prénom », « Email » et « Mot de passe ».

- [ ] Vérifié

---

### SM-5 : RM7, vers la page de signin

> ✅ **Ce qu'on vérifie :**
> - Le bouton « Se connecter » du header mène à la page de connexion.
> - Smoke parce que la navigation est assurée par React Router et le navigateur.

Précondition : visiteur sans session, page / ouverte.

1. Cliquer sur le bouton « Se connecter » du header.

Attendu : l'URL devient /signin, le titre « Se connecter » s'affiche avec les champs « Email », « Mot de passe » et le bouton « Me connecter ».

- [ ] Vérifié

---

## 3. Formulaire d'authentification

| RM | Inventaire | Ce qu'on vérifie | Scénario |
|---|---|---|---|
| RM32 | 🟢 | Bouton « Me connecter » désactivé tant que le mot de passe est vide | aucun smoke, couvert en unitaire |
| RM33 | 🟢 | Bouton « Créer un compte » désactivé tant qu'un champ requis est vide, prénom en espaces = vide | aucun smoke, couvert en unitaire |
| RM10, RM11, RM20 | 🟢 | Critères de validation signup, aucun format au signin | aucun smoke, couvert en unitaire |
| RM30 | 🟢 → smoke (décision utilisateur, inventaire à mettre à jour) | Erreurs de format affichées après la 1re soumission, puis mises à jour à la saisie | SM-20 |
| RM17 | 🟠 | Pendant l'appel, bouton désactivé, spinner, libellé aria | SM-6 (signin), SM-7 (signup) (complément smoke) |
| RM16 | 🔴 | Un double-clic n'envoie qu'une requête | SM-8 |
| RM9, RM13 | 🟠 | Message serveur affiché tel quel, sous Email pour `EMAIL_ALREADY_EXISTS`, en zone générale sinon | SM-9 (RM9), SM-10 (RM13) (complément smoke) |
| RM8, RM12 | 🔴 | Succès signup / signin → accueil connecté | SM-11 (RM8), SM-12 (RM12) |

### SM-20 : RM30, erreurs de format au signup : à la soumission, puis pendant la saisie

> ✅ **Ce qu'on vérifie :**
> - Les erreurs de format n'apparaissent qu'à la 1re soumission, puis l'erreur d'un champ disparaît dès qu'on le corrige, sans nouvelle soumission.
> - Passé en smoke par décision de l'utilisateur : le choix des erreurs à montrer reste testable en unitaire, mais leur affichage et leur mise à jour à la frappe dans le vrai formulaire ne se voient que dans un navigateur.
> - Numéroté SM-20 pour ne pas renuméroter les scénarios existants ; sa place suit l'ordre de l'inventaire.

Précondition : visiteur sans session, page /signup ouverte.

1. Saisir « Marc » dans le champ « Prénom ».
2. Saisir « marc@test » dans le champ « Email ».
3. Saisir « abc » dans le champ « Mot de passe ».
4. Cliquer sur le bouton « Créer un compte ».
5. Remplacer le contenu du champ « Mot de passe » par « motdepasse123 ».

Attendu : avant l'étape 4, aucun message d'erreur n'est affiché. Après l'étape 4, « L'email n'est pas valide. » s'affiche sous le champ Email et « Le mot de passe doit contenir au moins 8 caractères. » sous le champ Mot de passe, les 2 champs passent en bordure rouge, et on reste sur /signup. Pendant l'étape 5, l'erreur du champ Mot de passe disparaît dès que la saisie atteint 8 caractères, sans nouveau clic ; l'erreur du champ Email reste affichée.

Note : 5 étapes, au-delà du format smoke (3–4). Le message « Le prénom est requis. » n'est pas atteignable par ce parcours : avec un prénom vide ou fait d'espaces, RM33 garde le bouton désactivé et la soumission n'a pas lieu.

- [ ] Vérifié

---

### SM-6 : RM17, état de chargement du bouton au signin

> ✅ **Ce qu'on vérifie :**
> - Pendant l'appel de connexion, le bouton est désactivé, son libellé est remplacé par un spinner et son nom accessible devient « Connexion en cours ».
> - Complément smoke : la décision « désactivé si requête en vol » est testée en unitaire ; ici on vérifie que l'état « en vol » vient bien du vrai appel (TanStack Query) et que le spinner et l'aria sont rendus.

Précondition : visiteur sans session, compte « Marc » existant, page /signin ouverte, réseau ralenti dans les outils du navigateur (profil « Slow 4G » ou équivalent, pour que l'appel dure assez pour être observé).

1. Saisir « marc@test.dev » dans le champ « Email ».
2. Saisir « motdepasse123 » dans le champ « Mot de passe ».
3. Cliquer sur le bouton « Me connecter ».

Attendu : tant que l'appel est en cours, le texte « Me connecter » n'est plus visible, un spinner le remplace, le bouton est désactivé et son nom accessible est « Connexion en cours » (texte non visible à l'écran). À la fin de l'appel, on arrive sur /.

- [ ] Vérifié

---

### SM-7 : RM17, état de chargement du bouton au signup

> ✅ **Ce qu'on vérifie :**
> - Pendant l'appel de création de compte, le bouton est désactivé, son libellé est remplacé par un spinner et son nom accessible devient « Création du compte en cours ».
> - Complément smoke, même raison que SM-6.

Précondition : visiteur sans session, page /signup ouverte, réseau ralenti (« Slow 4G » ou équivalent).

1. Saisir « Léa » dans le champ « Prénom ».
2. Saisir un email neuf dans le champ « Email ».
3. Saisir « motdepasse123 » dans le champ « Mot de passe ».
4. Cliquer sur le bouton « Créer un compte ».

Attendu : tant que l'appel est en cours, le texte « Créer un compte » n'est plus visible sur le bouton, un spinner le remplace, le bouton est désactivé et son nom accessible est « Création du compte en cours » (texte non visible). À la fin de l'appel, on arrive sur /.

- [ ] Vérifié

---

### SM-8 : RM16, double-clic, une seule requête

> ✅ **Ce qu'on vérifie :**
> - Un double-clic sur « Me connecter » n'envoie qu'une seule requête de connexion.
> - Smoke parce que tout repose sur le timing réel du navigateur et de React (le 2e clic arrive-t-il avant que le bouton passe désactivé ?), qu'un test unitaire ne reproduit pas.

Précondition : visiteur sans session, compte « Marc » existant, page /signin ouverte, onglet Réseau des outils du navigateur ouvert et vidé.

1. Saisir « marc@test.dev » dans le champ « Email ».
2. Saisir « motdepasse123 » dans le champ « Mot de passe ».
3. Double-cliquer sur le bouton « Me connecter ».

Attendu : l'onglet Réseau montre **une seule** requête de connexion (`sign-in`) vers le backend, et on arrive sur / en état connecté.

- [ ] Vérifié

---

### SM-9 : RM9, email déjà pris : message sous le champ Email

> ✅ **Ce qu'on vérifie :**
> - Quand le serveur renvoie `EMAIL_ALREADY_EXISTS`, son `message` s'affiche tel quel sous le champ Email.
> - Complément smoke : le routage code → emplacement est testé en unitaire ; ici on vérifie que la vraie API renvoie bien ce code et ce texte.

Précondition : visiteur sans session, compte « marc@test.dev » existant, page /signup ouverte.

1. Saisir « Marc » dans le champ « Prénom ».
2. Saisir « marc@test.dev » dans le champ « Email ».
3. Saisir « motdepasse123 » dans le champ « Mot de passe ».
4. Cliquer sur le bouton « Créer un compte ».

Attendu : le message « Un compte avec cet email existe déjà » s'affiche sous le champ Email (pas dans une zone générale), et on reste sur /signup.

- [ ] Vérifié

---

### SM-10 : RM13, identifiants invalides : message générique en zone générale

> ✅ **Ce qu'on vérifie :**
> - Quand le serveur renvoie `INVALID_CREDENTIALS`, son `message` générique s'affiche tel quel dans la zone générale du formulaire, sous aucun champ, sans dire lequel est faux.
> - Complément smoke : le routage est testé en unitaire ; le texte et son caractère générique sont décidés par le backend.

Précondition : visiteur sans session, compte « marc@test.dev » existant, page /signin ouverte.

1. Saisir « marc@test.dev » dans le champ « Email ».
2. Saisir « mauvaismotdepasse » dans le champ « Mot de passe ».
3. Cliquer sur le bouton « Me connecter ».

Attendu : le message « Email ou mot de passe incorrect. » s'affiche dans la zone entre le champ Mot de passe et le bouton « Me connecter », aucun champ n'est marqué en erreur, et on reste sur /signin.

- [ ] Vérifié

---

### SM-11 : RM8, signup réussi : retour à l'accueil connecté

> ✅ **Ce qu'on vérifie :**
> - Après une création de compte réussie, l'utilisateur est ramené sur l'accueil, connecté.
> - Smoke parce que tout dépend de la vraie création de session Better Auth, du cookie joint grâce à `credentials: 'include'` et de la navigation réelle.

Précondition : visiteur sans session, page /signup ouverte.

1. Saisir « Léa » dans le champ « Prénom ».
2. Saisir un email neuf dans le champ « Email ».
3. Saisir « motdepasse123 » dans le champ « Mot de passe ».
4. Cliquer sur le bouton « Créer un compte ».

Attendu : on arrive sur /, le titre affiche « Quoi de neuf aujourd'hui, Léa ? », le header affiche « Se déconnecter » et plus « Se connecter » ni « Créer un compte ».

- [ ] Vérifié

---

### SM-12 : RM12, signin réussi : retour à l'accueil connecté

> ✅ **Ce qu'on vérifie :**
> - Après une connexion réussie, l'utilisateur est ramené sur l'accueil, connecté.
> - Smoke, même raison que SM-11 (session réelle, cookie cross-origin, navigation).

Précondition : visiteur sans session, compte « Marc » existant, page /signin ouverte.

1. Saisir « marc@test.dev » dans le champ « Email ».
2. Saisir « motdepasse123 » dans le champ « Mot de passe ».
3. Cliquer sur le bouton « Me connecter ».

Attendu : on arrive sur /, le titre affiche « Quoi de neuf aujourd'hui, Marc ? », le header affiche « Se déconnecter » et plus « Se connecter » ni « Créer un compte ».

- [ ] Vérifié

---

## 4. Le toast d'arrivée

| RM | Inventaire | Ce qu'on vérifie | Scénario |
|---|---|---|---|
| RM3, RM4 | 🟠 | Toast « Bienvenue {prénom}, ton compte est créé. » après signup, « Content de te revoir, {prénom} » après signin | SM-13 (RM3), SM-14 (RM4) (complément smoke) |
| RM24, RM25 | 🔴 | Pas de toast après rechargement, « retour » navigateur, ou ouverture directe avec session persistée | SM-15, SM-16 (RM24), SM-17 (RM25) |

### SM-13 : RM3, toast de bienvenue après un signup

> ✅ **Ce qu'on vérifie :**
> - En arrivant sur l'accueil après une création de compte, un toast affiche « Bienvenue {prénom}, ton compte est créé. ».
> - Complément smoke : le choix du message est testé en unitaire ; ici on vérifie le transport de l'origine « signup » jusqu'à l'accueil (le serveur ne la fournit pas) et l'affichage par Sonner.

Précondition : visiteur sans session, page /signup ouverte.

1. Saisir « Léa » dans le champ « Prénom ».
2. Saisir un email neuf dans le champ « Email ».
3. Saisir « motdepasse123 » dans le champ « Mot de passe ».
4. Cliquer sur le bouton « Créer un compte ».

Attendu : sur /, un toast s'affiche en haut à droite avec le texte « Bienvenue Léa, ton compte est créé. » et une croix de fermeture.

- [ ] Vérifié

---

### SM-14 : RM4, toast de retour après un signin

> ✅ **Ce qu'on vérifie :**
> - En arrivant sur l'accueil après une connexion, un toast affiche « Content de te revoir, {prénom} », sans point final.
> - Complément smoke, même raison que SM-13 (origine « signin » transportée par le front).

Précondition : visiteur sans session, compte « Marc » existant, page /signin ouverte.

1. Saisir « marc@test.dev » dans le champ « Email ».
2. Saisir « motdepasse123 » dans le champ « Mot de passe ».
3. Cliquer sur le bouton « Me connecter ».

Attendu : sur /, un toast s'affiche en haut à droite avec le texte exact « Content de te revoir, Marc » (sans point final).

- [ ] Vérifié

---

### SM-15 : RM24, pas de toast après un rechargement

> ✅ **Ce qu'on vérifie :**
> - Recharger l'accueil après l'arrivée ne fait pas réapparaître le toast.
> - Smoke parce que ce qui casse ici est la survie de l'origine dans l'historique du navigateur (état de navigation restauré au rechargement), alors même que notre fonction de choix du message est correcte.

Précondition : arrivé sur / juste après un signin réussi (comme SM-14), le toast « Content de te revoir, Marc » est affiché.

1. Recharger la page.

Attendu : l'accueil s'affiche en état connecté (« Quoi de neuf aujourd'hui, Marc ? ») et aucun toast n'apparaît.

- [ ] Vérifié

---

### SM-16 : RM24, pas de toast après un « retour » navigateur

> ✅ **Ce qu'on vérifie :**
> - Revenir sur l'accueil par l'historique du navigateur ne fait pas réapparaître le toast.
> - Smoke, même raison que SM-15 : l'origine ne doit pas survivre dans l'entrée d'historique de l'accueil.

Précondition : arrivé sur / juste après un signin réussi (comme SM-14), le toast « Content de te revoir, Marc » est affiché.

1. Cliquer sur le bouton « Précédent » du navigateur.
2. Cliquer sur le bouton « Suivant » du navigateur.

Attendu : après chaque étape, aucun toast n'apparaît ; à l'étape 2, on est de retour sur / en état connecté, sans toast.

- [ ] Vérifié

---

### SM-17 : RM25, pas de toast à l'ouverture directe avec session persistée

> ✅ **Ce qu'on vérifie :**
> - Un utilisateur dont la session est persistée qui ouvre directement l'accueil voit la page personnalisée sans toast.
> - Smoke parce que le cas dépend de la vraie session persistée (cookie) et de l'absence réelle d'origine dans la navigation.

Précondition : session de « Marc » ouverte dans ce navigateur (connexion faite plus tôt), aucun onglet Kommit ouvert.

1. Ouvrir http://localhost:5173/ dans un nouvel onglet.

Attendu : le titre affiche « Quoi de neuf aujourd'hui, Marc ? » et aucun toast n'apparaît.

- [ ] Vérifié

---

## 5. Sign out et fin de session

| RM | Inventaire | Ce qu'on vérifie | Scénario |
|---|---|---|---|
| RM5 | 🔴 | Déconnexion : session fermée, accueil non connecté, sans modale ni toast | SM-18 |
| RM31 | 🔴 | Session expirée : au chargement suivant, accueil non connecté, sans message | SM-19 |

### SM-18 : RM5, déconnexion silencieuse

> ✅ **Ce qu'on vérifie :**
> - Un clic sur « Se déconnecter » ferme la session côté serveur et repasse l'accueil en état visiteur, sans modale ni toast.
> - Smoke parce que la fermeture de session est faite par l'API et le retour à l'état visiteur dépend de la vraie réponse de session.

Précondition : session de « Marc » ouverte, page / ouverte en état connecté, aucun toast affiché.

1. Cliquer sur le bouton « Se déconnecter ».
2. Recharger la page.

Attendu : dès l'étape 1, sans modale de confirmation ni toast, l'accueil affiche « Prêt(e) pour ton daily standup ? » et le header « Se connecter » / « Créer un compte ». Après l'étape 2, l'accueil reste en état visiteur (la session est bien fermée côté serveur).

- [ ] Vérifié

---

### SM-19 : RM31, session expirée silencieuse

> ✅ **Ce qu'on vérifie :**
> - Quand la session a expiré, le chargement suivant affiche l'accueil en état visiteur, sans aucun message.
> - Smoke parce que l'expiration est décidée par le backend et le cookie. On la simule en supprimant le cookie de session.

Précondition : session de « Marc » ouverte, page / ouverte en état connecté, aucun toast affiché.

1. Supprimer le cookie de session Better Auth (`better-auth.session_token`, domaine localhost) dans l'onglet Application des outils du navigateur.
2. Recharger la page.

Attendu : l'accueil affiche « Prêt(e) pour ton daily standup ? » et le header « Se connecter » / « Créer un compte », sans toast, sans modale, sans message d'erreur.

- [ ] Vérifié
