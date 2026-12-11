# Gérer votre budget

Un compte comme Claude Pro ne permet pas un usage illimité. **Si vous utilisez l'agent toute la journée, il ne vous restera probablement plus de tokens en milieu de semaine.** Gérer ce budget fait partie du travail, comme en entreprise, où chaque appel à un modèle se paie.

## Comment fonctionnent les limites

Claude Pro et ChatGPT Plus ont deux limites :

| Limite | Quand vous l'atteignez |
|---|---|
| **Par session de 5 heures** | Vous attendez la fin de la session, qui a commencé à votre premier message. |
| **Par semaine** | Vous attendez le renouvellement hebdomadaire, parfois pendant plusieurs jours. |

- **Le clavardage puise dans le même budget.** Avec Claude Pro, claude.ai et Claude Code partagent les mêmes limites. Avec ChatGPT Plus, c'est la même chose pour ChatGPT et Codex. Si vous les utilisez pour vos autres cours, il vous en restera moins pour le projet.
- **Tous les modèles comptent dans les mêmes limites**, mais un petit modèle en consomme moins.
- **Les chiffres exacts changent souvent.** Fiez-vous à ce que votre outil affiche. Voyez [les commandes utiles](04-configurer.md#commandes).

## Ce qui consomme

**À chaque message, l'agent relit toute la conversation** : vos messages, ses réponses, les fichiers qu'il a lus et la sortie des commandes qu'il a lancées. Le vingtième message d'une conversation coûte donc beaucoup plus cher que le premier.

| Ce qui coûte cher | Pourquoi |
|---|---|
| Une longue conversation | Tout l'historique est relu à chaque message. |
| Faire lire de gros fichiers ou des dossiers entiers | Tout ce que l'agent lit reste dans la conversation. |
| La sortie complète d'un build, des tests ou d'un journal | Des milliers de lignes, dont trois sont utiles. |
| Les captures d'écran | Une image coûte plus cher que la même information en texte. |
| Corriger à répétition | Chaque essai relit tous les essais ratés. |
| Plusieurs agents en même temps | Chacun consomme de son côté. |
| Un gros modèle, un niveau de réflexion élevé | Des réponses plus longues, qui comptent plus dans la limite. |

## Planifier votre sprint

Un sprint dure une semaine, comme la limite hebdomadaire : **votre budget de la semaine est votre budget de sprint.**

- **Notez quand votre limite hebdomadaire se renouvelle** et comparez avec la date de la revue de sprint.
- **Divisez votre limite par le nombre de jours de travail du sprint**, et prenez un peu moins : c'est votre budget du jour. Avec cinq jours, visez moins de 20 % par jour.
- **Regardez votre consommation au début et à la fin de chaque journée.**
- **Gardez une réserve pour la fin du sprint.** Il y a toujours des bogues à corriger juste avant la revue.
- **Gardez l'agent pour ce qui en vaut la peine** : du code nouveau et répétitif, un bogue difficile, comprendre du code que vous ne connaissez pas. Pas pour ce que vous faites aussi vite vous-même.

## Choisir le modèle {#modele}

Chaque outil offre plusieurs modèles. **Le plus gros n'est pas toujours le meilleur choix** : il consomme plus, il est plus lent, et pour une tâche simple il ne fait pas mieux.

| Modèle | Chez Claude | Pour |
|---|---|---|
| **Léger** | Haiku | Expliquer une erreur ou un bout de code, renommer, générer des données de démonstration, une petite modification bien décrite. |
| **De tous les jours** | Sonnet | La plupart des tâches : une fonctionnalité bien découpée, des tests, un bogue ordinaire. |
| **Gros** | Opus | Planifier une fonctionnalité complexe, un bogue qui résiste au modèle de tous les jours, une décision d'architecture. |

**Prenez le modèle de tous les jours par défaut.** Passez au gros pour planifier, ou quand le modèle de tous les jours a échoué deux fois, puis revenez-y. Prenez le léger pour les questions rapides.

Codex et Gemini ont l'équivalent, avec des versions *mini* ou *Flash*. Plusieurs outils permettent aussi de régler le niveau de réflexion : plus de réflexion aide pour un problème difficile, mais consomme plus.

:::warning
Certains modèles ne sont pas inclus dans l'abonnement et vous sont facturés en plus. Vérifiez avant de choisir un modèle que vous ne connaissez pas.
:::

## Économiser

| Habitude | Pourquoi |
|---|---|
| Une tâche, une conversation. Videz-la entre deux tâches. | Vous ne payez pas pour relire une tâche terminée. |
| Si vous devez continuer une longue conversation, résumez-la. | Le résumé remplace l'historique. |
| Nommez les fichiers à regarder. | L'agent n'a pas à fouiller le projet pour les trouver. |
| Collez seulement l'erreur utile, pas tout le journal. | Le reste ne fait que gonfler la conversation. |
| Demandez un plan avant une grosse tâche. | Un plan corrigé coûte moins cher que du code refait. |
| Écrivez les règles du projet dans le [fichier d'instructions](04-configurer.md#instructions). | Vous ne les réexpliquez pas à chaque conversation. |
| Faites vous-même ce qu'un outil fait gratuitement : formater le code, `add-migration`, chercher dans le code. | Ces outils ne consomment aucun token. |
| Arrêtez après deux ou trois essais ratés. | Voyez [Après](02-cycle-consigne.md#apres). |

## Quand vous n'avez plus de tokens {#plus-de-tokens}

**Vous continuez à travailler.** Vous saviez programmer avant d'avoir un agent, et vous le savez encore.

Quand il vous en reste peu, passez au modèle léger et gardez l'agent pour ce qui le mérite vraiment. Quand il ne vous en reste plus :

- **Codez vous-même**, avec la documentation officielle et vos notes de cours.
- **Prenez les tâches qui ne demandent pas d'agent** : tests manuels, relecture de PR, données de démonstration, préparation de la revue de sprint, maquettes.
- **Travaillez en paire** avec un coéquipier sur son problème ou le vôtre.
- **Demandez de l'aide à un coach technique** : c'est son rôle. Voyez [Rôles des profs](../03-roles-des-profs.md).
- **Dites-le à la mêlée**, pour que l'équipe en tienne compte dans la répartition du travail.
