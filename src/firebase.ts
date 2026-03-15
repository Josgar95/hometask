// src/firebase.ts
import admin from "firebase-admin";

if (!admin.apps.length) {
    admin.initializeApp({
        credential: admin.credential.applicationDefault(), // or serviceAccount
    });
}

export const auth = admin.auth();
export const db = admin.firestore();