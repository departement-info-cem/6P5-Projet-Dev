# Mon site ne répond pas

Suivez les étapes dans l'ordre. La plupart des pannes se règlent à la première.

## 1. Le dernier déploiement a-t-il réussi ?

Dans l'onglet **Actions** du dépôt (`eqN-api`, `eqN-web` ou `eqN-flutter`), ouvrez le dernier workflow **Déployer**.

| Ce que vous voyez | Ce qu'il faut faire |
|---|---|
| ❌ Échec | Ouvrez l'étape en rouge et lisez la **première** erreur. Si l'API a planté, la raison est à l'étape « Montrer les journaux ». Corrigez-la dans une nouvelle PR, ou [revenez en arrière](04-deployer.md#revenir-en-arrière). |
| 🟡 En attente (« Queued ») | Un autre workflow de l'équipe est en cours. Attendez qu'il finisse. Après 30 minutes, avertissez un coach technique. |
| ✅ Réussi | Passez à l'étape 2. |
| Aucun workflow | Rien n'a encore été déployé. Fusionnez une première PR dans `main`. |

## 2. Que dit le navigateur ?

| Message | Cause | Ce qu'il faut faire |
|---|---|---|
| **Gateway Timeout** ou **Bad Gateway** | Le site ou l'API est arrêté. | Dans l'onglet **Actions**, choisissez **Déployer**, puis **Run workflow**. |
| Le site s'affiche, mais sans données | L'API a une erreur. | Ouvrez `https://eqN.projets.cemti.ca/api/health`, puis passez à l'étape 3. |
| **404** sur une adresse en `/api` | Cette route n'existe pas dans l'API. | Comparez avec `https://eqN.projets.cemti.ca/api/swagger`. |
| **500** | Le code de l'API a planté. | Passez à l'étape 3. |

## 3. Que disent les journaux ?

Ouvrez `https://eqN-logs.projets.cemti.ca` et choisissez le conteneur `api` ou `web`. Cherchez la dernière erreur.

| Erreur | Cause | Ce qu'il faut faire |
|---|---|---|
| `relation "..." already exists` ou `column "..." does not exist` | La base de données ne correspond plus à vos migrations. | [Réinitialisez la BD](04-deployer.md#migrations-et-base-de-données). |
| `PendingModelChangesWarning` | Il manque une migration. | `dotnet ef migrations add NomDeLaMigration --project Api`, puis une nouvelle PR. |
| Autre chose | Une erreur dans votre code. | Refaites la même action sur votre poste, avec le débogueur. |

## Toujours en panne ?

Écrivez à un coach technique, avec le lien du workflow et l'erreur copiée au complet.
