import type { Question } from '../types/mmse';

export const questions: Question[] = [
  {
    id: 1,
    section: 'Orientation',
    text: 'En quelle année sommes-nous ?',
    type: 'radio',
    maxScore: 1,
    options: ['Correct', 'Incorrect']
  },
  {
    id: 2,
    section: 'Orientation',
    text: 'En quelle saison ?',
    type: 'radio',
    maxScore: 1,
    options: ['Correct', 'Incorrect']
  },
  {
    id: 3,
    section: 'Orientation',
    text: 'En quel mois ?',
    type: 'radio',
    maxScore: 1,
    options: ['Correct', 'Incorrect']
  },
  {
    id: 4,
    section: 'Orientation',
    text: 'Quel jour du mois ?',
    type: 'radio',
    maxScore: 1,
    options: ['Correct', 'Incorrect']
  },
  {
    id: 5,
    section: 'Orientation',
    text: 'Quel jour de la semaine ?',
    type: 'radio',
    maxScore: 1,
    options: ['Correct', 'Incorrect']
  },
  {
    id: 6,
    section: 'Orientation',
    text: "Quel est le nom de l'hôpital où nous sommes ?",
    type: 'radio',
    maxScore: 1,
    options: ['Correct', 'Incorrect']
  },
  {
    id: 7,
    section: 'Orientation',
    text: 'Dans quelle ville se trouve-t-il ?',
    type: 'radio',
    maxScore: 1,
    options: ['Correct', 'Incorrect']
  },
  {
    id: 8,
    section: 'Orientation',
    text: 'Quel est le nom du département dans lequel est située cette ville ?',
    type: 'radio',
    maxScore: 1,
    options: ['Correct', 'Incorrect']
  },
  {
    id: 9,
    section: 'Orientation',
    text: 'Dans quelle province ou région est située ce département ?',
    type: 'radio',
    maxScore: 1,
    options: ['Correct', 'Incorrect']
  },
  {
    id: 10,
    section: 'Orientation',
    text: 'A quel étage sommes-nous ?',
    type: 'radio',
    maxScore: 1,
    options: ['Correct', 'Incorrect']
  },
  {
    id: 11,
    section: 'Apprentissage',
    text: 'Cigare ou Citron ou Fauteuil',
    type: 'radio',
    maxScore: 1,
    options: ['Correct', 'Incorrect'],
    instruction: 'Répéter les 3 mots'
  },
  {
    id: 12,
    section: 'Apprentissage',
    text: 'Fleur ou Clé ou Tulipe',
    type: 'radio',
    maxScore: 1,
    options: ['Correct', 'Incorrect']
  },
  {
    id: 13,
    section: 'Apprentissage',
    text: 'Porte ou Ballon ou Canard',
    type: 'radio',
    maxScore: 1,
    options: ['Correct', 'Incorrect']
  },
  {
    id: 14,
    section: 'Attention et calcul',
    text: '100 - 7 = 93',
    type: 'radio',
    maxScore: 1,
    options: ['Correct', 'Incorrect'],
    instruction: 'Compter à partir de 100 en retirant 7 à chaque fois'
  },
  {
    id: 15,
    section: 'Attention et calcul',
    text: '93 - 7 = 86',
    type: 'radio',
    maxScore: 1,
    options: ['Correct', 'Incorrect']
  },
  {
    id: 16,
    section: 'Attention et calcul',
    text: '86 - 7 = 79',
    type: 'radio',
    maxScore: 1,
    options: ['Correct', 'Incorrect']
  },
  {
    id: 17,
    section: 'Attention et calcul',
    text: '79 - 7 = 72',
    type: 'radio',
    maxScore: 1,
    options: ['Correct', 'Incorrect']
  },
  {
    id: 18,
    section: 'Attention et calcul',
    text: '72 - 7 = 65',
    type: 'radio',
    maxScore: 1,
    options: ['Correct', 'Incorrect']
  },
  {
    id: 11,
    section: 'Rappel',
    text: 'Cigare ou Citron ou Fauteuil',
    type: 'radio',
    maxScore: 1,
    options: ['Correct', 'Incorrect'],
    instruction: 'Pouvez-vous me dire quels étaient les 3 mots que je vous ai demandés de répéter et de retenir tout à l\'heure ?'
  },
  {
    id: 12,
    section: 'Rappel',
    text: 'Fleur ou Clé ou Tulipe',
    type: 'radio',
    maxScore: 1,
    options: ['Correct', 'Incorrect']
  },
  {
    id: 13,
    section: 'Rappel',
    text: 'Porte ou Ballon ou Canard',
    type: 'radio',
    maxScore: 1,
    options: ['Correct', 'Incorrect']
  },
  {
    id: 22,
    section: 'Langage',
    text: 'Quel est le nom de cet objet ? (montrer un crayon)',
    type: 'image',
    maxScore: 1,
    options: ['Correct', 'Incorrect'],
    image: 'pencil'
  },
  {
    id: 23,
    section: 'Langage',
    text: 'Quel est le nom de cet objet ? (montrer une montre)',
    type: 'image',
    maxScore: 1,
    options: ['Correct', 'Incorrect'],
    image: 'watch'
  },
  {
    id: 24,
    section: 'Langage',
    text: 'Écoutez bien et répétez après moi : "PAS DE MAIS, DE SI, NI DE ET"',
    type: 'radio',
    maxScore: 1,
    options: ['Correct', 'Incorrect']
  },
  {
    id: 25,
    section: 'Langage',
    text: 'Prenez cette feuille de papier avec votre main droite',
    type: 'radio',
    maxScore: 1,
    options: ['Correct', 'Incorrect'],
    instruction: 'Écoutez bien et faites ce que je vais vous dire'
  },
  {
    id: 26,
    section: 'Langage',
    text: 'Pliez-la en deux',
    type: 'radio',
    maxScore: 1,
    options: ['Correct', 'Incorrect']
  },
  {
    id: 27,
    section: 'Langage',
    text: 'Et jetez-la par terre',
    type: 'radio',
    maxScore: 1,
    options: ['Correct', 'Incorrect']
  },
  {
    id: 28,
    section: 'Langage',
    text: 'FERMEZ LES YEUX - Faites ce qui est écrit',
    type: 'action',
    maxScore: 1,
    options: ['Correct', 'Incorrect']
  },
  {
    id: 29,
    section: 'Langage',
    text: 'Voulez-vous m\'écrire une phrase, ce que vous voulez, mais une phrase entière',
    type: 'photo',
    maxScore: 1,
    options: ['Correct', 'Incorrect']
  },
  {
    id: 30,
    section: 'Praxies constructives',
    text: 'Voulez-vous recopier ce dessin ?',
    type: 'photo',
    maxScore: 1,
    options: ['Correct', 'Incorrect']
  }
];
