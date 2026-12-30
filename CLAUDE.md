Ce dépôt est le mod Claude Code « ouvrir-vscode » : une icône sous la zone de saisie qui ouvre le dossier de travail de la session dans VS Code.

## Installer le mod (si l'utilisateur le demande)

1. Vérifie que le système est Windows (le mod utilise `cmd`) et que `code --version` répond. Sinon, dis-le et arrête-toi.
2. Lance `claude plugin list`. Si `ouvrir-vscode` y figure déjà, quelle que soit sa source, ne l'installe pas en double : signale-le et propose de désinstaller l'ancienne copie d'abord.
3. Installe en portée user :
   `claude plugin install ouvrir-vscode --marketplace neoxnitro/claude-desk-mod-vsc-working-dir-link`
   Si une confirmation est demandée pour ajouter la marketplace, fais-la valider par l'utilisateur.
4. Vérifie avec `claude plugin list` que le mod est activé.
5. Dis à l'utilisateur d'ouvrir une nouvelle session. L'icône `⧉` apparaît sous la saisie dès que le dossier de travail contient un fichier (vérification au démarrage et à la fin de chaque réponse).

Ne modifie pas le code pour l'installer. Il ne demande ni clé ni configuration.

## Modifier le mod

Le code est dans `hooks/register.tsx`, le contrat d'état dans `types/index.d.ts`. Relance `claude plugin test .` et `claude plugin validate .` après chaque changement. Le dossier doit être vérifié à la fin de chaque réponse de Claude, jamais par minuterie.
