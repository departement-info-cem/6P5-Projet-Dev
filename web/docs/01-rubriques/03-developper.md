# Développer sur votre poste

Votre API a besoin d'une base de données et d'un stockage de fichiers. **Docker les lance pour vous** : vous n'avez ni Postgres ni serveur à installer.

Docker sert seulement pour l'API. Le site et l'application mobile se lancent comme dans vos cours, avec `npm run dev` ou `flutter run`.

## Docker en bref

| Mot | Ce que c'est |
|---|---|
| **Image** | Un programme prêt à lancer, par exemple Postgres. |
| **Conteneur** | Une image en marche. Il se supprime et se recrée sans risque. |
| **`compose.yaml`** | La liste des conteneurs dont votre API a besoin. Il est dans le dépôt `eqN-api`. |

## Lancer l'API

1. Ouvrez **Docker Desktop** et attendez « Engine running », en bas à gauche.
2. Ouvrez `Api.sln` dans Visual Studio. Dans le menu **Affichage**, choisissez **Terminal**, puis lancez :

   ```bash
   docker compose up -d bd garage s3manager
   ```

   La première fois, Docker télécharge les images. Cela prend quelques minutes.

3. Appuyez sur **F5**. Swagger s'ouvre, et vous pouvez utiliser le débogueur comme d'habitude.

Les conteneurs continuent de tourner quand vous fermez Visual Studio. La prochaine fois, ouvrez Docker Desktop et appuyez sur F5 : s'il y a une erreur, refaites l'étape 2.

:::info À la maison
Installez [Docker Desktop](https://www.docker.com/products/docker-desktop/) avec les options par défaut.
:::

## Voir vos données

| Données | Où |
|---|---|
| Base de données | Dans DataGrip : `localhost`, port **5433**, usager `postgres`, mot de passe `Passw0rd`, base de données `projet` |
| Fichiers envoyés à l'API | http://localhost:8082 |

:::warning
Le port est bien **5433**. Sur les postes du cégep, le port 5432 est celui d'un autre Postgres, qui ne contient pas vos données.
:::

## Ce qui change par rapport à vos cours

| Dans vos cours | Dans ce projet |
|---|---|
| `update-database` | Inutile : l'API applique les migrations quand elle démarre. `add-migration` fonctionne comme avant. |
| `DateTime.Now` | `DateTime.UtcNow`. Postgres refuse d'enregistrer `DateTime.Now`. |
| `Where(x => x.Nom.Contains("chat"))` trouve « Chat » | Postgres distingue les majuscules. Utilisez `Where(x => EF.Functions.ILike(x.Nom, "%chat%"))`. |
| Les images sont enregistrées dans un dossier | Elles vont dans Garage : suivez l'exemple de `FichiersController.cs`. En ligne, un dossier serait vidé à chaque déploiement. |

## Repartir d'une base de données vide

Arrêtez l'API, puis lancez :

```bash
docker compose down -v
docker compose up -d bd garage s3manager
```

Au prochain F5, l'API recrée la base de données avec toutes les migrations.

:::danger
Les fichiers envoyés à l'API sont supprimés aussi. Seul votre poste est touché : pour la base de données en ligne, voyez [Déployer votre projet](04-deployer.md#migrations-et-base-de-données).
:::

## Ça ne marche pas

| Message | Cause | Ce qu'il faut faire |
|---|---|---|
| `Failed to connect`, avec le port 5433 | La base de données n'est pas lancée. | Refaites les étapes 1 et 2. |
| `dockerDesktopLinuxEngine` | Docker Desktop n'est pas ouvert. | Ouvrez-le et attendez « Engine running ». |
| `address already in use` | L'API tourne déjà dans Docker. | `docker compose stop api` |
| `toomanyrequests` | Trop de téléchargements à partir du cégep. | Dans Docker Desktop, connectez-vous avec un compte Docker gratuit, puis réessayez. |
| `PendingModelChangesWarning` | Il manque une migration. | `add-migration NomDeLaMigration` |
| `Cannot write DateTime with Kind=Local` | Vous enregistrez `DateTime.Now`. | Remplacez-le par `DateTime.UtcNow`. |
