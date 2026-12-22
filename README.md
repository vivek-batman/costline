# Costline
*Every rupee, every project.*

A spending log that tracks expenses by project. It works on phone, tablet and desktop and runs on GitHub Pages.

## Features
- **Home**: total spend, this month and this financial year, daily average, due reminders, projects, 12-month chart, categories
- **Quick add**: type or say `cement 4500 Site A`. The app shows the amount, category, project, date and payment mode it read before you add it
- **Receipts**: up to 4 photos per expense, shrunk to about 350 KB or less each
- **Monthly PDF**: a client-ready summary per project, with optional vendor names and receipt photos
- **Transactions**: expenses with filters, search, and cleared / pending / monthly status
- **Calendar**: spend per day, monthly items due, and add an expense on any day
- **Reports**: spend by category, by period and project, with CSV and PDF export
- **Projects**: client/site, dates, notes, timeline, archive
- **Settings**: eight themes, your own categories (add, rename, remove), payment accounts, backup and restore
- Works on phone, tablet and desktop. Installs as an app and works offline
- Data is saved in the browser (localStorage). Optional Firebase sync works across devices

Costline is a spending log. Income, transfer, budget and savings-goal records made in the earlier version stay in your data but are not shown.

Expenses recorded in the first version still work. Cash payments count against the Cash account and all others against Bank account, until you edit them.

## 1. Publish on GitHub Pages
1. Go to github.com → **New repository**, name it `costline`, and make it **Public**.
2. **Add file → Upload files**: upload `index.html`, `manifest.webmanifest`, `sw.js`, `README.md` and the `icons` folder, then **Commit**.
3. **Settings → Pages**: choose **Deploy from a branch**, set branch `main` and folder `/ (root)`, then **Save**.
4. After 1–2 minutes the app is live at `https://<username>.github.io/costline/`.

### Install as an app
Open the live URL, then:

| Device | Steps |
|---|---|
| Windows / Mac (Chrome or Edge) | **Settings → Install app**, or the install icon in the address bar |
| Android (Chrome) | **Settings → Install app**, or **⋮ → Add to Home screen → Install** |
| iPhone / iPad (Safari) | **Share → Add to Home Screen**. The installed app starts empty, so export a backup in Safari first and restore it in the app |

After the first visit the app also opens offline. Updates pushed to `main` show the next time it is opened online.

Without step 2 below, each device keeps its own data. Use **Settings → Export backup** regularly.

## 2. Optional: sync across devices (Firebase, free tier)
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
         allow read, write: if request.auth != null && request.auth.uid == uid
        && request.auth.token.email == '<your Google email>' && request.auth.token.email_verified == true;
       }
     }
   }
   ```
6. **Project settings → Your apps → Web (`</>`)** → Register, then copy `firebaseConfig`.
7. In `index.html`, set `FIREBASE_CONFIG` to your config object, then re-upload the file.
8. On each device, tap **Sign in to sync** (top bar or Settings) and use the same Google account.

The Firebase web config is not secret. The security rules above are what limit each user to their own data.

## Data and limits
- Firestore stores all of a user's data in one document. Its 1 MB limit fits roughly 4,000–5,000 expenses.
- Receipt photos are stored separately, one Firestore document each under `users/<uid>/receipts`, so they do not use that 1 MB. The rules above already cover them. They count towards the project's total Firestore storage.
- A photo is downloaded to a device the first time it is opened there. A JSON backup includes only the photos already on that device.
- PDF pages are images, so their text cannot be selected or searched.
- Voice entry uses the browser's speech service, which may send the audio to the browser's maker. Browsers without it show no microphone button.
- When two devices edit at once, each record keeps its newest edit. Deletions are tracked and synced.
- Clearing browser data removes the local copy. Cloud data and JSON backups are not affected.
- A monthly item is not added automatically. Home shows a reminder from 7 days before it is due, and **Record** adds it.

## Credits
Font: Plus Jakarta Sans (SIL Open Font License 1.1). Icons: Lucide (ISC License).
