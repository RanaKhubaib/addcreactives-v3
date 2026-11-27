import { cert, getApps, initializeApp, type App } from "firebase-admin/app";
import { FieldValue, getFirestore, type Firestore } from "firebase-admin/firestore";

export type LeadCollectionName =
  | "contact_submissions"
  | "audit_requests"
  | "newsletter_subscribers";

export interface StoredLeadPayload {
  type: "contact" | "planner" | "audit" | "newsletter";
  sourcePage: string;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  [key: string]: unknown;
}

let adminApp: App | null = null;
let adminDb: Firestore | null = null;
let warnedMissing = false;

export function isFirebaseAdminConfigured(): boolean {
  return Boolean(
    process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID &&
      process.env.FIREBASE_CLIENT_EMAIL &&
      process.env.FIREBASE_PRIVATE_KEY
  );
}

export function getFirebaseAdminDb(): Firestore | null {
  if (!isFirebaseAdminConfigured()) {
    if (!warnedMissing) {
      console.warn(
        "[ADD Creatives] Firebase Admin credentials missing — Firestore persistence skipped gracefully."
      );
      warnedMissing = true;
    }
    return null;
  }

  try {
    if (!adminApp) {
      const existing = getApps();
      if (existing.length > 0) {
        adminApp = existing[0];
      } else {
        const privateKey = process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, "\n");
        adminApp = initializeApp({
          credential: cert({
            projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
            clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
            privateKey,
          }),
        });
      }
    }

    if (!adminDb && adminApp) {
      adminDb = getFirestore(adminApp);
    }

    return adminDb;
  } catch (error) {
    console.error("[ADD Creatives] Firebase Admin initialization failed:", error);
    return null;
  }
}

export function resolveCollectionForType(
  type: StoredLeadPayload["type"]
): LeadCollectionName {
  if (type === "audit") return "audit_requests";
  if (type === "newsletter") return "newsletter_subscribers";
  return "contact_submissions";
}

/**
 * Persists a validated lead document to Firestore. Returns the created document
 * ID when configured, or null cleanly when env keys are not yet populated.
 */
export async function saveLeadToFirestore(
  payload: StoredLeadPayload
): Promise<{ saved: boolean; id: string | null; collection: LeadCollectionName }> {
  const collection = resolveCollectionForType(payload.type);
  const db = getFirebaseAdminDb();

  if (!db) {
    return { saved: false, id: null, collection };
  }

  try {
    const docRef = await db.collection(collection).add({
      ...payload,
      status: "new",
      createdAt: FieldValue.serverTimestamp(),
      createdAtIso: new Date().toISOString(),
    });
    return { saved: true, id: docRef.id, collection };
  } catch (error) {
    console.error(`[ADD Creatives] Failed writing to ${collection}:`, error);
    return { saved: false, id: null, collection };
  }
}

/**
 * Helper ready for a future protected /admin leads dashboard.
 */
export async function listRecentLeads(
  collection: LeadCollectionName,
  limit = 50
): Promise<Array<Record<string, unknown>>> {
  const db = getFirebaseAdminDb();
  if (!db) return [];

  const snapshot = await db
    .collection(collection)
    .orderBy("createdAt", "desc")
    .limit(limit)
    .get();

  return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
}
