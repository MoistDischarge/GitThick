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

---

# Automatic backup to a GitHub repo (no Firebase needed)

GitThick can commit your data to a JSON file in a GitHub repo shortly after it changes.

1. Create a **private** repo for the data (for example `gitthick-data`) and tick "Add a README". Use a separate repo from the website so each backup doesn't rebuild your site, and so your workouts aren't public.
2. GitHub > Settings > Developer settings > Personal access tokens > **Fine-grained tokens** > Generate. Set "Only select repositories" to that repo, and Repository permissions > **Contents: Read and write**. Copy the token.
3. In the app: person icon > GitHub backup. Enter your username, the repo name, branch (usually `main`), and the token. Tap **Back up now** to test.
4. On a new phone or browser: enter the same details and tap **Restore**.

Notes: each backup is a commit (history grows), the token lives only in that browser's storage, and the file has the same format as Export, so either can restore the other.
