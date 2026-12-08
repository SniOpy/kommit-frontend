export const signupContent = {
  title: 'Créer un compte',
  firstNameLabel: 'Prénom*',
  emailLabel: 'Email*',
  emailPlaceholder: 'jean.dev@gmail.com',
  passwordLabel: 'Mot de passe*',
  submit: 'Créer un compte',
  pendingLabel: 'Création du compte en cours',
  footerText: 'Tu as déjà un compte ? ',
  footerLink: 'Connecte-toi.',
  firstNameRequired: 'Le prénom est requis.',
  emailInvalid: "L'email n'est pas valide.",
  passwordTooShort: 'Le mot de passe doit contenir au moins 8 caractères.',
}

export const signinContent = {
  title: 'Se connecter',
  emailLabel: 'Email',
  emailPlaceholder: 'jean.dev@gmail.com',
  passwordLabel: 'Mot de passe',
  submit: 'Me connecter',
  pendingLabel: 'Connexion en cours',
  footerText: 'Pas de compte ? ',
  footerLink: 'Créer un compte maintenant',
  footerEnd: '.',
}

export const authContent = {
  securityNotice: 'Authentification sécurisée',
}

export const arrivalToastContent = {
  afterSignup: (firstName: string) => `Bienvenue ${firstName}, ton compte est créé.`,
  afterSignin: (firstName: string) => `Content de te revoir, ${firstName}`,
}
