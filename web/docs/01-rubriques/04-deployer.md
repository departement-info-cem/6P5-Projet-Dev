# Déployer votre projet

**Une PR fusionnée dans `main` met votre projet en ligne.** Il n'y a rien à installer ni à configurer.

```mermaid
flowchart LR
  poste[Votre poste] -->|push| branche[Votre branche]
  branche -->|PR approuvée, puis fusionnée| main
  main -->|workflow « Déployer »| site[eqN.projets.cemti.ca]
```

## Vos dépôts et vos adresses

Votre équipe a un numéro, par exemple `eq3`. Remplacez `eqN` par le vôtre.

| Dépôt | Contenu | En ligne |
|---|---|---|
| `eqN-api` | API ASP.NET Core | `https://eqN.projets.cemti.ca/api/swagger` |
| `eqN-web` | site React | `https://eqN.projets.cemti.ca` |
| `eqN-mobile` | application Flutter pour Android | APK dans l'onglet **Releases** du dépôt |

Votre site est en Flutter ? Le dépôt `eqN-flutter` remplace `eqN-web` et `eqN-mobile` : le site et l'application Android y partagent le même code.

Trois outils sont réservés à votre équipe. Connectez-vous avec votre compte GitHub.

| Adresse | Pour |
|---|---|
| `https://eqN-logs.projets.cemti.ca` | lire les journaux de l'API et du site |
| `https://eqN-bd.projets.cemti.ca` | voir le contenu de la base de données |
| `https://eqN-fichiers.projets.cemti.ca` | voir les fichiers envoyés à l'API |

Le `README.md` de chaque dépôt explique comment lancer le projet sur votre poste.

## Mettre en ligne

1. Créez une branche, faites vos changements et ouvrez une PR vers `main`.
2. Le workflow **Vérifier la PR** compile le code et lance les tests.
3. Un coéquipier approuve la PR.
4. Fusionnez. Le workflow **Déployer** se lance : suivez-le dans l'onglet **Actions**.

Les fichiers des workflows sont dans `.github/workflows`. Lisez-les : ils sont courts, et vous pouvez les modifier.

:::info
Une seule compilation se fait à la fois par équipe. Un workflow « Queued » attend son tour.
:::

## Migrations et base de données

L'API applique les migrations manquantes chaque fois qu'elle démarre. Il suffit donc de les mettre dans votre PR.

Vous avez supprimé ou refait des migrations ? La base de données en ligne ne correspond plus à votre code, et l'API refuse de démarrer. Réinitialisez la base de données :

1. Dans le dépôt `eqN-api`, ouvrez l'onglet **Actions**.
2. Choisissez **Réinitialiser la BD**, puis **Run workflow**.

:::danger
Toutes les données en ligne sont supprimées. Prévoyez du code qui recrée vos données de démonstration.
:::

## Revenir en arrière

La dernière PR a brisé le site ?

1. Ouvrez la PR fusionnée sur GitHub.
2. Cliquez sur **Revert**, puis faites approuver et fusionnez la PR créée.

L'ancienne version revient en ligne. Si la PR annulée contenait une migration, réinitialisez aussi la base de données.

Le site ne répond toujours pas ? Voyez [Mon site ne répond pas](05-site-en-panne.md).
