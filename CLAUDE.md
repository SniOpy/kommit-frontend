# kommit-frontend

Frontend de Kommit, une application React + TypeScript construite avec Vite. Il parle au repo `kommit-backend`, qui est indépendant et a sa propre stack.

Stack : React, TypeScript (v6), Tailwind (v4), shadcn/ui (avec Base UI), TanStack Query, React Router, React Hook Form, Zod, Vite. Gestionnaire de paquets : pnpm. Vitest, React Testing Library et Playwright sont prévus dans la stack, mais ils ne seront installés qu'au moment où un ticket en aura besoin.

Les conventions du projet (architecture, nommage, fichiers, UI, tests…) sont dans `.claude/rules/`.

## Arborescence

Cette arborescence sera mise à jour au fur et à mesure de l'avancement du projet.

```
kommit-frontend/
├── .claude/
│   ├── rules/           # conventions du projet
│   └── skills/          # skills du projet
├── .github/
│   └── workflows/ci.yml # CI : lint, build et tests sur chaque PR vers dev
├── .vscode/
├── scripts/             # utilitaires du skill run-qa (URL de QA, comptes de test)
├── src/
│   ├── main.tsx         # point d'entrée : monte l'app dans le DOM
│   ├── App.tsx          # assemblage de l'app : providers et routes
│   ├── index.css        # styles globaux, Tailwind et thème shadcn
│   ├── assets/          # images utilisées au runtime (logo)
│   ├── components/
│   │   ├── ui/          # composants génériques (dont ceux générés par shadcn)
│   │   └── pages/
│   │       ├── HomePage/   # accueil, visiteur ou connecté
│   │       ├── SignupPage/ # création de compte
│   │       └── SigninPage/ # connexion
│   ├── data/            # textes statiques des écrans
│   ├── logic/
│   │   └── auth/        # logique métier de l'authentification, testée en Vitest
│   ├── lib/
│   │   ├── api/         # appels réseau vers le backend
│   │   ├── queryClient.ts # client TanStack Query
│   │   └── utils.ts     # helper cn() de shadcn
│   └── types/
│       └── apiContract.ts # contrat d'API partagé avec le backend
├── .gitignore
├── .nvmrc               # version de Node, en local et en CI
├── CLAUDE.md            # ce fichier
├── components.json      # config de la CLI shadcn
├── index.html
├── package.json
├── pnpm-lock.yaml
├── tsconfig.json
├── tsconfig.app.json
├── tsconfig.node.json
└── vite.config.ts
```
