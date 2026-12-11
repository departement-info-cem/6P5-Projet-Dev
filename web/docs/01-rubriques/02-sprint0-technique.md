# Préparation technique du projet

La préparation technique sert entre autre à mettre en place votre projet. Tout ce qui ne se retrouve pas dans les Sprints de développement doit se retrouver ici.

Pensez donc à tout ce qui n'a pas de valeur inhérente pour le client qui doit être fait pour permettre au projet de fonctionner.

Pendant la préparation du projet, vous allez:
- faire une planification de sprint
  - on veut un écran web qui prend un champ texte, quand on envoie le texte avec le bouton, l'application va au serveur et répond "bonjour " suivi du texte envoyé
  - on veut une application mobile qui effectue la même action
  - on veut le serveur et l'API nécessaire pour que cela fonctionne
- on fera des petites mêlées aux demi-journées pour voir où on en est
- on fera une revue de sprint à la fin pour voir si on a réussi à faire ce qu'on voulait
  - le coach d'équipe va jouer le rôle de PO pour cette revue
  - si le travail rencontre votre définition de terminé, c'est gagné sinon on continue

Chaque cérémonie est une version miniature de la vraie cérémonie. Toutefois cela vous permet
de se remémorer les étapes sur une fonctionnalité qui ne compte pas.

## Architecture

- Choisir une architecture parmi les suivantes :

TODO : Faire des diagrammes des différents architectures proposées

- Valider l'architecture de votre application avec le coach d'équipe et / ou les coach technique.

## Git

- Lisez la [charte d'utilisation](06-charte.md), imprimez-la et remettez-la signée par toute l'équipe à votre coach d'équipe.
- Vos dépôts GitHub sont créés : `eqN-api`, `eqN-web` et `eqN-mobile`, ou `eqN-api` et `eqN-flutter` si votre site est en Flutter. Acceptez l'invitation reçue par courriel.
- Assurez vous que tous les membres de l'équipe ont accès à tous les repos
- Assurez vous que tous les coach techniques ainsi que votre coach d'équipe ont accès à tous les repos
- Chaque changement passe par une PR vers `main`, approuvée par un coéquipier. Il n'y a pas de branche `dev`.
- Lisez [Déployer votre projet](04-deployer.md) : une PR fusionnée dans `main` est mise en ligne.

## Agent de programmation

- Lisez [Développer avec un agent](07-developpement-agentique/01-principes.md), puis configurez votre outil en suivant [Configurer votre outil](07-developpement-agentique/04-configurer.md).

## Backend

Le dépôt `eqN-api` contient déjà une application .NET avec PostgreSQL, l'authentification (Identity et JWT) et Swagger.

- L'API se lance sur le poste de chaque membre de l'équipe (voir [Développer sur votre poste](03-developper.md)).
- Dans Swagger, vous pouvez créer un compte, vous connecter et utiliser le token reçu.
- Une action WebAPI ayant les spécifications suivantes :
  - `GET /api/TestController/monSuperTest`.
  - Prend en paramètre une chaîne de caractères.
  - Retourne la chaîne de caractères donnée en paramètre inversée en json : `{ "text": "dlroW olleH" }`.
  - Renvoie une erreur si la chaîne de caractères est vide
- L'API est en ligne, avec cette action.

## Frontend (web et mobile)

Les dépôts `eqN-web` et `eqN-mobile`, ou `eqN-flutter`, contiennent déjà une application qui appelle l'API.

- Page de connexion / création de compte
- Page où on voit un champ de saisie de texte et un bouton
  - Accessible seulement si on est connecté. (Web seulement)
  - À l'appui sur le bouton, on récupère le contenu du champ texte et on l'envoie à l'appel d'API créé à l'étape sur le backend.
  - On affiche le résultat de l'appel dans un champ texte.
- Le site est en ligne, et l'APK est dans l'onglet *Releases* du dépôt `eqN-mobile` ou `eqN-flutter`.
- Traductions Anglais / Français complétées
- Gestion d'erreur multilingue
