# Costline
*Every rupee, every project.*

A simple spending log that tracks expenses by project. It works on phone, tablet and desktop and runs on GitHub Pages.

## Features
- Unlimited projects, each with a client/site, colour and notes
- Expenses with amount (₹), date, category, payment mode, description and vendor
- Totals per project and overall: all-time spend, this month's spend, entry count, last entry date
- Category breakdown, category filter chips and search
- Archive, edit and delete projects
- CSV export (one project or all), plus JSON backup and restore
- Dark mode and a layout that adapts to phone, tablet and desktop
- Installs as an app and opens offline
- Data is saved in the browser (localStorage). Google sign-in syncs it across devices through Firebase

Live: https://vivek-batman.github.io/costline/

Income, transfer and budget records made in the earlier version of Costline are kept in your data but no longer shown.

## 1. Publish on GitHub Pages
1. Go to github.com → **New repository**, name it `costline`, and make it **Public**.
2. **Add file → Upload files**: upload `index.html`, `manifest.webmanifest`, `sw.js`, `README.md` and the `icons` folder, then **Commit**.
3. **Settings → Pages**: choose **Deploy from a branch**, set branch `main` and folder `/ (root)`, then **Save**.
4. After 1–2 minutes the app is live at `https://<username>.github.io/costline/`.
5. Phone or tablet: open the URL, then choose **Share / ⋮ → Add to Home Screen**.

Without step 2 below, each device keeps its own data. Use **Menu → Export backup** regularly.

## 2. Sync across devices (Firebase, free tier)
The live app is already connected to Firebase project `costline-2588a`. These steps are only for a new Firebase project.

1. Go to console.firebase.google.com → **Add project** named `costline` (Analytics can be off).
2. **Authentication → Sign-in method → Google → Enable**.
3. **Authentication → Settings → Authorized domains → Add** `<username>.github.io`.
4. **Firestore Database → Create database**: choose production mode, region `asia-south1`.
5. **Firestore → Rules**: paste the rules below and **Publish**.
   ```
   rules_version = '2';
   service cloud.firestore {
     match /databases/{db}/documents {
       match /users/{uid}/{doc=**} {
         allow read, write: if request.auth != null && request.auth.uid == uid;
       }
     }
   }
   ```
6. **Project settings → Your apps → Web (`</>`)** → Register, then copy `firebaseConfig`.
7. In `index.html`, replace `const FIREBASE_CONFIG = null;` with your config object, then re-upload the file.
8. On each device, tap **Sign in to sync** (top bar) and use the same Google account.

The Firebase web config is not secret. The security rules above are what limit each user to their own data.

## Data and limits
- Firestore stores all of a user's data in one document. Its 1 MB limit fits roughly 4,000–5,000 expenses.
- When two devices edit at once, each record keeps its newest edit. Deletions are tracked and synced.
- Clearing browser data removes the local copy. Cloud data and JSON backups are not affected.
