# Configurer votre outil

Faites cette configuration pendant la [préparation technique](../02-sprint0-technique.md). Vous verrez du même coup ce qu'une petite fonctionnalité coûte en tokens.

## Choisir votre outil

| Outil | Compte | Documentation |
|---|---|---|
| **Claude Code** (suggéré) | Claude Pro | [code.claude.com/docs](https://code.claude.com/docs) |
| Codex | ChatGPT Plus | [developers.openai.com/codex](https://developers.openai.com/codex) |
| Gemini CLI | Google | [github.com/google-gemini/gemini-cli](https://github.com/google-gemini/gemini-cli) |

Les trois se lancent dans un terminal, par exemple celui de Visual Studio ou de VS Code, dans le dossier de votre dépôt.

## Les commandes utiles {#commandes}

| Besoin | Claude Code | Codex | Gemini CLI |
|---|---|---|---|
| Voir votre consommation | `/usage` | `/status` | `/stats` |
| Vider la conversation | `/clear` | `/new` | `/clear` |
| Résumer la conversation | `/compact` | `/compact` | `/compress` |
| Changer de modèle | `/model` | `/model` | `/model` |
| Interrompre l'agent | `Échap` | `Échap` | `Échap` |
| Fichier d'instructions | `CLAUDE.md` | `AGENTS.md` | `GEMINI.md` |

Avec ChatGPT Plus, la consommation de votre abonnement est aussi affichée dans les paramètres de ChatGPT, sous **Usage**.

## Le fichier d'instructions {#instructions}

L'agent lit ce fichier au début de chaque conversation. Écrivez-y ce qu'il doit toujours savoir sur votre projet, pour ne pas avoir à le répéter.

**Gardez-le court** : il fait partie de chaque conversation, donc il consomme des tokens à chaque message.

Pour que toute l'équipe partage les mêmes règles, quel que soit son outil, écrivez-les dans un fichier `AGENTS.md` à la racine de chaque dépôt :

- Codex lit `AGENTS.md` directement.
- Pour Claude Code, ajoutez un fichier `CLAUDE.md` qui contient seulement la ligne `@AGENTS.md`.
- Pour Gemini CLI, ajoutez un fichier `GEMINI.md` qui contient seulement la ligne `@AGENTS.md`.

Un exemple pour `eqN-api`, tiré de [Développer sur votre poste](../03-developper.md) :

```md title="AGENTS.md"
# API de l'équipe eqN

API ASP.NET Core, base de données PostgreSQL, authentification Identity et JWT.

- Utilise DateTime.UtcNow, jamais DateTime.Now : Postgres refuse de l'enregistrer.
- Pour chercher du texte sans tenir compte des majuscules, utilise EF.Functions.ILike.
- Les fichiers envoyés vont dans Garage : suis l'exemple de FichiersController.cs.
- Ne lance jamais update-database : l'API applique les migrations au démarrage.
- Ne pousse jamais de branche et ne fusionne jamais de PR.
```

Ajoutez aussi les versions de .NET, de React ou de Flutter de votre projet. Sans elles, l'agent utilise souvent d'anciennes façons de faire.

## Les permissions {#permissions}

L'agent vous demande la permission avant de lancer une commande ou de modifier un fichier. **Gardez ces demandes.** N'utilisez pas les options qui acceptent tout sans demander, souvent appelées « YOLO ».

Vous pouvez autoriser une fois pour toutes les commandes sans danger, comme lancer les tests ou `git status`. N'acceptez jamais, même une seule fois sans y penser :

| Commande | Pourquoi |
|---|---|
| `git push`, surtout avec `--force` | Vous seul décidez de ce qui part sur GitHub. |
| `git reset --hard`, `git clean` | Votre travail non sauvegardé disparaît. |
| `docker compose down -v` | Votre base de données locale et vos fichiers sont effacés. |
| Une commande sur la base de données en ligne ou la VM | Une erreur touche votre site en ligne. |
| Lire un fichier qui contient des secrets, comme `.env` | Son contenu part chez le fournisseur du modèle. |

## À faire pendant la préparation technique

- Chaque membre de l'équipe installe l'outil et se connecte avec **son propre compte**.
- Ajoutez `AGENTS.md`, et au besoin `CLAUDE.md` ou `GEMINI.md`, dans chaque dépôt, par une PR.
- Réalisez une partie de la fonctionnalité « bonjour » avec l'agent, en suivant [le cycle d'une consigne](02-cycle-consigne.md).
- Notez ce que cette partie a coûté et quand votre limite hebdomadaire se renouvelle.
