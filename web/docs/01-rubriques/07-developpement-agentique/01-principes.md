# Développer avec un agent

Un agent de programmation lit votre code, lance des commandes et modifie des fichiers pour vous. Nous vous suggérons **Claude Code avec un compte Claude Pro**, mais Codex (avec ChatGPT Plus) et Gemini CLI conviennent aussi. Ces pages s'appliquent aux trois.

Bien utilisé, un agent vous fait gagner beaucoup de temps. Mal utilisé, il vide votre budget en deux jours et vous laisse du code que vous ne comprenez pas.

## Vous êtes l'auteur de votre code

Tout ce que vous fusionnez est à vous, peu importe qui l'a tapé.

**Pendant l'évaluation formative du code, le coach technique peut vous demander d'expliquer n'importe quelle ligne de votre fonctionnalité.** Si vous ne pouvez pas expliquer un bout de code, ne le fusionnez pas : demandez à l'agent de vous l'expliquer, lisez la documentation ou réécrivez-le.

## Vous n'arrêtez jamais de travailler

Deux choses ne doivent jamais arriver :

1. **Arrêter de travailler parce que vous n'avez plus de tokens.** Un budget épuisé n'excuse pas une tâche non livrée. Voyez [Quand vous n'avez plus de tokens](03-budget.md#plus-de-tokens).
2. **Regarder votre téléphone pendant que l'agent travaille.** Ce temps sert à avancer autre chose. Voyez [Quoi faire pendant que l'agent travaille](02-cycle-consigne.md#attente).

Gardez en tête que le projet final est une simulation d'un environnement de travail. Qu'est-ce que votre superviseur dirait s'il vous voyait *doomscroller* sur votre téléphone pendant les heures de travail ?

## L'agent suit les mêmes règles que vous

- Chaque changement passe par une PR approuvée par un coéquipier. **L'agent ne pousse jamais sur `main` et ne fusionne jamais** : une fusion dans `main` met votre projet en ligne.
- La [charte](../06-charte.md) s'applique à ce que vous envoyez à l'agent. Ce que vous lui donnez part chez le fournisseur du modèle : jamais de vraies données personnelles, de secrets des dépôts ni d'accès à la VM.
- Un compte par personne. Partager un compte est interdit par la charte et par les conditions des fournisseurs.

## Dans cette section

| Page | Pour |
|---|---|
| [Le cycle d'une consigne](02-cycle-consigne.md) | Préparer une demande, travailler pendant que l'agent s'exécute, vérifier le résultat. |
| [Gérer votre budget](03-budget.md) | Tenir toute la semaine et choisir le bon modèle. |
| [Configurer votre outil](04-configurer.md) | Installer l'outil pendant la préparation technique et lui donner les règles du projet. |
