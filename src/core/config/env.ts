type FirebaseEnv = {
  apiKey: string;
  authDomain: string;
  projectId: string;
  storageBucket: string;
  messagingSenderId: string;
  appId: string;
};

function readFirebaseEnv(): FirebaseEnv | null {
  const config = {
    apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
    authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
    projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
    storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
    appId: import.meta.env.VITE_FIREBASE_APP_ID,
  };

  const values = Object.values(config);
  const hasAnyValue = values.some(Boolean);
  const hasAllValues = values.every(Boolean);

  if (!hasAnyValue) {
    return null;
  }

  if (!hasAllValues) {
    throw new Error(
      'Incomplete Firebase configuration. Copy .env.example to .env and fill all variables.',
    );
  }

  return config as FirebaseEnv;
}

export const firebaseEnv = readFirebaseEnv();
export const isFirebaseConfigured = firebaseEnv !== null;
