# Le cycle d'une consigne

Une consigne (un *prompt*) se prépare, s'exécute, puis se vérifie. La plupart des tokens gaspillés viennent d'une consigne mal préparée ou d'un résultat mal vérifié.

```mermaid
flowchart LR
  avant[Avant : préparer] --> pendant[Pendant : avancer autre chose]
  pendant --> apres[Après : vérifier]
  apres -->|à refaire| avant
  apres -->|compris et testé| pr[PR]
```

## Avant {#avant}

1. **Choisissez une petite tâche**, qui deviendra une PR. Si vous ne pouvez pas la décrire en quelques phrases, découpez-la.
2. **Faites un commit avant de lancer l'agent.** Si le résultat ne vous plaît pas, `git stash -u` met de côté tout ce qu'il a fait, et vous repartez de votre commit.
3. **Videz la conversation** si la tâche précédente n'a rien à voir avec la nouvelle.
4. **Choisissez le modèle** selon la difficulté. Voyez [Choisir le modèle](03-budget.md#modele).
5. **Écrivez la consigne.** Elle donne :
   - **le but**, du point de vue de l'usager ;
   - **où regarder** : les fichiers concernés, ou un exemple à suivre ;
   - **les limites** : ce qu'il ne faut pas toucher ;
   - **comment savoir que c'est fini** : le comportement attendu, le test qui doit passer.
6. **Pour une grosse tâche, demandez d'abord un plan**, sans modifier de fichiers. Relisez-le et corrigez-le avant de lancer le travail : corriger un plan coûte bien moins cher que corriger du code.

| Consigne vague | Consigne utile |
|---|---|
| « Ajoute une photo de profil. » | « Ajoute à l'API un endpoint `PUT /api/usagers/moi/photo` qui reçoit une image et l'enregistre dans Garage, comme le fait `FichiersController.cs`. Ne touche pas au site. C'est fini quand je peux envoyer une image dans Swagger et la voir sur http://localhost:8082. » |
| « Ça marche pas, répare. » | « `POST /api/fichiers` renvoie une erreur 500 quand l'image dépasse 1 Mo. Voici l'exception : *(seulement le message et les premières lignes de la pile)*. Trouve la cause et explique-la-moi avant de modifier quoi que ce soit. » |

## Pendant {#pendant}

**Lisez chaque demande de permission avant d'accepter.** Refusez ce que vous ne comprenez pas. Voyez [les permissions](04-configurer.md#permissions) pour ce qu'il ne faut jamais accepter.

**Interrompez tôt** (`Échap`) dès que l'agent part dans la mauvaise direction. Chaque minute de plus coûte des tokens et produit du code à défaire. Précisez la consigne et relancez.

### Quoi faire pendant que l'agent travaille {#attente}

Pour une tâche de quelques secondes, suivez ce que fait l'agent à l'écran : vous apprenez, et vous repérez les erreurs tôt. Pour une tâche plus longue, **avancez autre chose** :

| Pour la tâche en cours | Pour l'équipe |
|---|---|
| Écrire les étapes du test manuel que vous ferez à la fin. | Relire la PR d'un coéquipier : elle bloque peut-être son travail. |
| Lire la documentation de la librairie que l'agent utilise, pour pouvoir expliquer son code. | Mettre à jour votre tâche sur le tableau du sprint. |
| Préparer la description de la PR. | Aider un coéquipier bloqué. |
| Préparer la consigne de la tâche suivante. | Préparer des données de démonstration pour la revue de sprint. |

À la mêlée du matin, notez deux ou trois petites tâches de ce genre : vous saurez quoi faire à la prochaine attente.

:::warning
Lancer un deuxième agent sur une autre tâche pendant que le premier travaille double votre consommation. Avec un compte Pro, ce n'est pas une bonne façon d'occuper l'attente.
:::

## Après {#apres}

1. **Lisez le diff au complet**, dans VS Code ou avec `git diff`. Tant qu'une ligne n'est pas claire, posez la question à l'agent.
2. **Testez vous-même.** Lancez l'application, essayez le cas normal et les cas limites, lancez les tests. Un agent qui annonce « c'est terminé » ne l'est pas toujours.
3. **Vérifiez les tests qu'il a écrits.** Un agent écrit parfois des tests qui ne vérifient rien, ou modifie un test pour qu'il passe.
4. **Vérifiez les paquets qu'il a ajoutés.** Un agent invente parfois un nom de paquet. Avant d'en garder un, vérifiez qu'il existe, qu'il est maintenu et que vous en avez vraiment besoin.
5. **Si le résultat est mauvais, ne l'arrangez pas à coups de petites demandes.** Après deux ou trois essais, faites `git stash -u`, videz la conversation et repartez d'une meilleure consigne. Ou faites-le vous-même.
6. **Faites le commit et la PR.** Gardez la PR petite : votre coéquipier doit pouvoir la relire en entier.
7. **Regardez ce que la tâche a coûté.** Si c'est plus que prévu, cherchez pourquoi avant la tâche suivante.
