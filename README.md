# Grammaire

A French grammar trainer web app (installable on iPhone and Android) for memorising conjugations, pronouns and the most common words with spaced repetition. The interface is in English.

## Features

- Conjugation engine covering 129 common verbs in 13 tenses and moods (présent to subjonctif passé and passé simple), including reflexive verbs and past participle agreement
- 36 grammar topics with drills and explanations
- Pronoun order trainer: je le lui donne, donne-le-moi, je la lui ai donnée
- Words test with the 500 most common French words, in both directions, plus a level check
- Practice modes: typing, multiple choice, flip cards and fill-in sentences
- Spaced repetition; progress synced across devices with Google sign-in

Plain JavaScript and Firebase (Hosting, Firestore, Auth). No build step.

## Setup

1. Create a Firebase project with Firestore and Google sign-in enabled (this app shares one with [Grammatica](https://github.com/JustWanderer42/grammatica) as a further hosting site; progress is stored under `users/{uid}/frChunks`).
2. Put your web config in `public/firebase-config.js`, the project id in `.firebaserc` and your hosting site in `firebase.json`.
3. Deploy:

```bash
firebase deploy --only hosting
```

## Credits

Created by [JustWanderer42](https://github.com/JustWanderer42), built with [Claude](https://claude.com/claude-code).
