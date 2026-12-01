import { getApp, getApps, initializeApp } from "firebase/app";

const env = import.meta.env;

export const firebaseConfig = {

  apiKey: env.VITE_FIREBASE_API_KEY,
  authDomain: env.VITE_FIREBASE_AUTH_DOMAIN,
  databaseURL: env.VITE_FIREBASE_DATABASE_URL,
  projectId: env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: env.VITE_FIREBASE_APP_ID
};

const requiredConfig = [
  ["apiKey", "VITE_FIREBASE_API_KEY"],
  ["authDomain", "VITE_FIREBASE_AUTH_DOMAIN"],
  ["databaseURL", "VITE_FIREBASE_DATABASE_URL"],
  ["projectId", "VITE_FIREBASE_PROJECT_ID"],
  ["appId", "VITE_FIREBASE_APP_ID"],
];

export const missingFirebaseConfig = requiredConfig
  .filter(([key]) => !firebaseConfig[key]?.trim())
  .map(([, variable]) => variable);

export const isFirebaseConfigured = missingFirebaseConfig.length === 0;
export const firebaseConfigError = isFirebaseConfigured
  ? ""
  : `Firebase is not configured. Set ${missingFirebaseConfig.join(", ")} in the project-root .env file and restart the dev server.`;

/* ---------- admin allowlist ----------
 * Comma-separated list of emails that are always allowed into the admin
 * console, regardless of what the database says. This is the bootstrap path:
 * it lets the very first administrator reach the console before any
 * `admins/{uid}` record exists (and before the custom `admin` claim has been
 * minted). Anyone else must be promoted at runtime through the admin console.
 */
export const ADMIN_EMAILS = (env.VITE_ADMIN_EMAILS || "admin@gmail.com")
  .split(",")
  .map((email) => email.trim().toLowerCase())
  .filter(Boolean);

export function isAdminEmail(email) {
  return typeof email === "string" && ADMIN_EMAILS.includes(email.trim().toLowerCase());
}

export const app = isFirebaseConfigured
  ? getApps().length > 0
    ? getApp()
    : initializeApp(firebaseConfig)
  : null;
