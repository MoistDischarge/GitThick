# GitThick: accounts, sync and following (optional)

GitHub Pages can't store user data, so accounts use Google's free Firebase (Spark plan). Without it the app still works; use Account > Backup to move data between devices by file.

1. Go to https://console.firebase.google.com and create a project.
2. Build > Authentication > Get started. Enable **Email/Password** and **Google**.
3. Authentication > Settings > Authorized domains: add `YOURNAME.github.io`.
4. Build > Firestore Database > Create database (production mode).
5. Firestore > Rules: paste the rules below and Publish.
6. Project settings > Your apps > Web (`</>`): register an app and copy the config object.
7. Paste it into `firebase-config.js` (replace `null`), commit, and push.

## Firestore rules
```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{uid}/{doc=**} {
      allow read, write: if request.auth != null && request.auth.uid == uid;
    }
    match /usernames/{name} {
      allow read: if request.auth != null;
      allow create: if request.auth != null && request.resource.data.uid == request.auth.uid;
    }
    match /profiles/{uid} {
      allow read: if request.auth != null;
      allow write: if request.auth != null && request.auth.uid == uid;
      match /following/{t} {
        allow read, write: if request.auth != null && request.auth.uid == uid;
      }
      match /feed/{id} {
        allow read: if request.auth != null;
        allow write: if request.auth != null && request.auth.uid == uid;
      }
    }
  }
}
```

## Privacy notes
- Your full workout data (`users/...`) is readable only by you.
- A short summary of each finished workout is posted to your feed so followers can see it. Any signed-in user who knows your username can follow you. Turn this off under Account > "Share workouts with followers".
