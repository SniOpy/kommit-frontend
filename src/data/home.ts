export const homeContent = {
  title: 'Kommit',
  subtitle: 'Vérification de la connexion avec le backend',
  server: {
    title: 'Serveur',
    description: "Interroge GET /health pour savoir si l'API répond.",
    button: 'Vérifier le serveur',
  },
  database: {
    title: 'Base de données',
    description: 'Interroge GET /db-health pour savoir si le backend atteint la base.',
    button: 'Vérifier la base de données',
  },
  serverOk: (uptimeSeconds: number) => `Serveur joignable, démarré depuis ${uptimeSeconds} s.`,
  databaseOk: (latencyMs: number) => `Base de données joignable, latence ${latencyMs} ms.`,
  databaseUnreachable: 'Le serveur répond, mais la base de données est injoignable.',
  pending: 'Vérification en cours…',
  networkError: 'Le serveur ne répond pas.',
}
