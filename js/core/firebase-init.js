// public/js/core/firebase-init.js
// ⚠️ Config is PUBLIC BY DESIGN. Security lives in Firestore/Storage rules + Cloud Functions.
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth }      from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { getStorage }   from "https://www.gstatic.com/firebasejs/10.12.2/firebase-storage.js";

// Paste the block Firebase Console → Project Settings → Your apps → Config gives you.
const firebaseConfig = {
  apiKey:            "PASTE_API_KEY",
  authDomain:        "prepsa-prod.firebaseapp.com",
  projectId:         "prepsa-prod",
  storageBucket:     "prepsa-prod.appspot.com",
  messagingSenderId: "PASTE_SENDER_ID",
  appId:             "PASTE_APP_ID",
};

export const app     = initializeApp(firebaseConfig);
export const auth    = getAuth(app);
export const db      = getFirestore(app);
export const storage = getStorage(app);
export const firebaseConfigPublic = firebaseConfig; // expose for debugging only
