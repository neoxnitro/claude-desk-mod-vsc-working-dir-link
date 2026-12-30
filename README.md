# ouvrir-vscode : le dossier de travail de Claude dans VS Code

Un mod pour **Claude Code** (app desktop) qui ajoute une icône `⧉` sous la zone de saisie. Un clic ouvre le dossier de travail de la session dans Visual Studio Code.

- L'icône n'apparaît que si le dossier de travail **existe et n'est pas vide**.
- Le dossier est vérifié au démarrage de la session puis **à la fin de chaque réponse de Claude** (aucune vérification périodique). Un fichier ajouté à la main est donc pris en compte à la réponse suivante.
- Le mod n'appelle pas le modèle et n'ajoute rien au contexte.
- Compatible avec [claude-desk-mod-barre-usage](https://github.com/neoxnitro/claude-desk-mod-barre-usage) : l'icône s'affiche sur la même ligne.

## Prérequis

- **Windows** (le mod lance VS Code via `cmd`).
- L'app desktop Claude Code, dans une version qui charge les mods (modules de hooks).
- La commande `code` disponible dans le PATH (vérifie avec `code --version`).

## Installation

```
claude plugin install ouvrir-vscode --marketplace neoxnitro/claude-desk-mod-vsc-working-dir-link
```

Dans l'app desktop : **+** à côté de la zone de saisie, **Plugins**, **Add marketplace** avec `neoxnitro/claude-desk-mod-vsc-working-dir-link`, puis **Add plugin**.

Ouvre ensuite une **nouvelle session**.

## Mettre à jour / désinstaller

```
claude plugin marketplace update claude-desk-mod-vsc-working-dir-link
claude plugin update ouvrir-vscode@claude-desk-mod-vsc-working-dir-link
```

```
claude plugin uninstall ouvrir-vscode@claude-desk-mod-vsc-working-dir-link
```

## Développement

Le code est dans `hooks/register.tsx`. Après une modification : `claude plugin test .` et `claude plugin validate .`.
