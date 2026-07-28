import { initializeApp } from "firebase/app";
import {
  getAuth,
  initializeAuth,
  browserLocalPersistence,
  inMemoryPersistence,
  signInWithPopup,
  GoogleAuthProvider,
  signOut,
} from "firebase/auth";
import {
  initializeFirestore,
  memoryLocalCache,
  doc,
  getDocFromServer,
} from "firebase/firestore";
import firebaseConfig from "../../../firebase-applet-config.json";

import type { FirebaseApp } from "firebase/app";
import type { Auth } from "firebase/auth";
import type { Firestore } from "firebase/firestore";

export let app: FirebaseApp;
export let db: Firestore;
export let auth: Auth;
export let googleProvider: any;

try {
  app = initializeApp(firebaseConfig);
  db = initializeFirestore(
    app,
    {
      localCache: memoryLocalCache(),
      experimentalForceLongPolling: true,
    },
    firebaseConfig.firestoreDatabaseId,
  ); // CRITICAL

  // Attempt to use initializeAuth to avoid throwing if local/indexedDB persistence fails
  let authInstance;
  try {
    authInstance = initializeAuth(app, {
      persistence: [browserLocalPersistence, inMemoryPersistence],
    });
  } catch (e) {
    try {
      authInstance = getAuth(app);
    } catch (e2) {
      console.error("Failed to initialize Auth", e2);
    }
  }
  auth = authInstance as Auth;

  googleProvider = new GoogleAuthProvider();
} catch (e) {
  console.error("Top-level Firebase init error:", e);
}

export async function testConnection() {
  try {
    await getDocFromServer(doc(db, "test", "connection"));
  } catch (error) {
    if (error instanceof Error) {
      if (error.message.includes("the client is offline") || error.message.includes("permissions")) {
        console.warn("Connection test failed (expected if rules/offline):", error.message);
      } else {
        console.warn("Connection test error:", error.message);
      }
    }
  }
}

export enum OperationType {
  CREATE = "create",
  UPDATE = "update",
  DELETE = "delete",
  LIST = "list",
  GET = "get",
  WRITE = "write",
}

interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null,
) {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error("Firestore Error: ", JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}
