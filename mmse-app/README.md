# Application Test MMSE

Application web progressive (PWA) pour faire passer des tests MMSE (Mini Mental State Examination) à des patients.

## Fonctionnalités

- ✅ Formulaire d'identification du patient (nom + date)
- ✅ 30 questions du test MMSE avec scoring automatique
- ✅ Affichage d'images pour les questions 22 (crayon) et 23 (montre)
- ✅ Affichage du texte "FERMEZ LES YEUX" et du dessin pour la question 28
- ✅ Capture photo pour la question 29 (phrase écrite)
- ✅ Capture photo pour la question 30 (dessin copié)
- ✅ Calcul automatique du score total sur 30
- ✅ Envoi du récapitulatif par email via Outlook
- ✅ Sauvegarde des résultats dans la base de données Supabase
- ✅ Application PWA installable sur mobile et tablette
- ✅ Interface responsive adaptée aux différents écrans

## Démarrage rapide

1. **Installer les dépendances**
   ```bash
   cd mmse-app
   npm install
   ```

2. **Lancer en mode développement**
   ```bash
   npm run dev
   ```

3. **Accéder à l'application**
   Ouvrez votre navigateur à l'adresse indiquée (généralement http://localhost:5173)

## Utilisation

1. **Démarrer un test**
   - Entrez le nom du patient
   - La date du jour s'affiche automatiquement
   - Cliquez sur "Commencer le test"

2. **Passer le test**
   - Répondez aux 30 questions dans l'ordre
   - Pour les questions 22 et 23, des images s'affichent automatiquement
   - Pour la question 28, le texte "FERMEZ LES YEUX" et le dessin s'affichent
   - Pour les questions 29 et 30, utilisez le bouton "📷 Prendre une photo" pour capturer les réponses du patient
   - Naviguez entre les questions avec les boutons "Précédent" et "Suivant"
   - Le score s'affiche en temps réel

3. **Terminer le test**
   - À la dernière question, cliquez sur "Terminer et envoyer"
   - Le test est enregistré dans la base de données
   - Outlook s'ouvre automatiquement avec un email pré-rempli contenant:
     - Nom du patient
     - Date du test
     - Score total sur 30
     - Détail par section
     - Note sur les photos capturées

## Installation comme PWA

### Sur Android
1. Ouvrez l'application dans Chrome
2. Appuyez sur le menu (⋮)
3. Sélectionnez "Ajouter à l'écran d'accueil"
4. Confirmez l'installation

### Sur iOS
1. Ouvrez l'application dans Safari
2. Appuyez sur le bouton Partager (⬆️)
3. Sélectionnez "Sur l'écran d'accueil"
4. Confirmez l'ajout

### Sur ordinateur
1. Cliquez sur l'icône d'installation dans la barre d'adresse
2. Confirmez l'installation

## Structure du test MMSE

Le test comprend 6 sections :

1. **Orientation** (10 points) - Questions 1 à 10
   - Date, saison, mois, jour du mois, jour de la semaine
   - Lieu : hôpital, ville, département, région, étage

2. **Apprentissage** (3 points) - Questions 11 à 13
   - Mémorisation de 3 mots

3. **Attention et calcul** (5 points) - Questions 14 à 18
   - Calcul : 100-7 cinq fois de suite

4. **Rappel** (3 points) - Questions 11 à 13 (répétées)
   - Rappel des 3 mots mémorisés

5. **Langage** (8 points) - Questions 22 à 29
   - Dénomination (crayon, montre)
   - Répétition de phrase
   - Commande en 3 temps
   - Lecture et exécution
   - Écriture d'une phrase

6. **Praxies constructives** (1 point) - Question 30
   - Copie d'un dessin

**Score total maximum : 30 points**

## Technologies utilisées

- React + TypeScript
- Vite
- Supabase (base de données)
- PWA (Progressive Web App)
- CSS moderne avec animations

## Build pour production

```bash
npm run build
```

Les fichiers de production sont générés dans le dossier `dist/`.

## Déploiement

Pour déployer l'application, vous pouvez utiliser n'importe quel hébergeur web statique :
- Netlify
- Vercel
- GitHub Pages
- Firebase Hosting

Assurez-vous que les variables d'environnement Supabase sont correctement configurées.

## Support

Pour toute question ou problème, consultez la documentation du test MMSE ou contactez le développeur.
