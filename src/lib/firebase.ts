// Read-only Firestore access over the REST API. `firebase-admin` needs gRPC, which
// Cloudflare Workers does not support; this uses only web APIs, so it runs on
// Cloudflare, Vercel and Node alike.
import {
  FIREBASE_CLIENT_EMAIL,
  FIREBASE_PRIVATE_KEY,
  FIREBASE_PROJECT_ID,
  PUBLIC_FIREBASE_PROJECT_ID,
} from 'astro:env/server';

const TOKEN_URL = 'https://oauth2.googleapis.com/token';
const FIRESTORE_URL = 'https://firestore.googleapis.com/v1';
const SCOPE = 'https://www.googleapis.com/auth/datastore';
const CACHE_MS = 60_000;

export type FirestoreDoc = { id: string } & Record<string, any>;

type FirestoreValue = Record<string, any>;
interface RestDocument {
  name: string;
  fields?: Record<string, FirestoreValue>;
}

// Kept in memory per server instance. Content edits therefore show within about a minute.
let accessToken: { value: string; expiresAt: number } | undefined;
const cache = new Map<string, { data: unknown; expiresAt: number }>();

function getCredentials() {
  const projectId = FIREBASE_PROJECT_ID || PUBLIC_FIREBASE_PROJECT_ID;
  if (!projectId || !FIREBASE_CLIENT_EMAIL || !FIREBASE_PRIVATE_KEY) {
    throw new Error(
      'Firebase credentials are missing. Set FIREBASE_PROJECT_ID, FIREBASE_CLIENT_EMAIL and FIREBASE_PRIVATE_KEY.',
    );
  }
  return { projectId, clientEmail: FIREBASE_CLIENT_EMAIL.trim(), privateKey: FIREBASE_PRIVATE_KEY };
}

/** Accepts the key with real newlines, literal "\n", or newlines lost when pasting. */
function decodePrivateKey(key: string): Uint8Array<ArrayBuffer> {
  const pem = key.replace(/\\[nr]/g, '\n').match(/-----BEGIN PRIVATE KEY-----([\s\S]+?)-----END PRIVATE KEY-----/);
  if (!pem) throw new Error('FIREBASE_PRIVATE_KEY is not a valid private key.');
  return Uint8Array.from(atob(pem[1].replace(/\s/g, '')), (char) => char.charCodeAt(0));
}

function base64Url(data: string | ArrayBuffer): string {
  const bytes = typeof data === 'string' ? new TextEncoder().encode(data) : new Uint8Array(data);
  return btoa(String.fromCharCode(...bytes)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

async function getAccessToken(clientEmail: string, privateKey: string): Promise<string> {
  if (accessToken && accessToken.expiresAt > Date.now()) return accessToken.value;

  const now = Math.floor(Date.now() / 1000);
  const claims = { iss: clientEmail, scope: SCOPE, aud: TOKEN_URL, iat: now, exp: now + 3600 };
  const unsigned = `${base64Url(JSON.stringify({ alg: 'RS256', typ: 'JWT' }))}.${base64Url(JSON.stringify(claims))}`;
  const algorithm = { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' };
  const key = await crypto.subtle.importKey('pkcs8', decodePrivateKey(privateKey), algorithm, false, ['sign']);
  const signature = await crypto.subtle.sign(algorithm.name, key, new TextEncoder().encode(unsigned));

  const response = await fetch(TOKEN_URL, {
    method: 'POST',
    body: new URLSearchParams({
      grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
      assertion: `${unsigned}.${base64Url(signature)}`,
    }),
  });
  if (!response.ok) throw new Error(`Google sign-in failed with status ${response.status}`);

  const token = (await response.json()) as { access_token: string; expires_in: number };
  accessToken = { value: token.access_token, expiresAt: Date.now() + (token.expires_in - 60) * 1000 };
  return accessToken.value;
}

/** Fetches a path below `/documents`. Returns null when it does not exist. */
async function request<T>(path: string): Promise<T | null> {
  const { projectId, clientEmail, privateKey } = getCredentials();
  const token = await getAccessToken(clientEmail, privateKey);
  const response = await fetch(`${FIRESTORE_URL}/projects/${projectId}/databases/(default)/documents/${path}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (response.status === 404) {
    await response.body?.cancel();
    return null;
  }
  if (!response.ok) throw new Error(`Firestore request failed with status ${response.status}`);
  return (await response.json()) as T;
}

function decodeValue(value: FirestoreValue): any {
  if ('nullValue' in value) return null;
  if ('integerValue' in value) return Number(value.integerValue);
  if ('arrayValue' in value) return (value.arrayValue.values ?? []).map(decodeValue);
  if ('mapValue' in value) return decodeFields(value.mapValue.fields);
  // Strings, booleans, doubles, timestamps (ISO strings) and the rest are used as they are
  return Object.values(value)[0];
}

function decodeFields(fields: Record<string, FirestoreValue> = {}): Record<string, any> {
  return Object.fromEntries(Object.entries(fields).map(([name, value]) => [name, decodeValue(value)]));
}

function decodeDocument(document: RestDocument): FirestoreDoc {
  return { ...decodeFields(document.fields), id: document.name.split('/').pop() ?? '' };
}

async function cached<T>(key: string, load: () => Promise<T>): Promise<T> {
  const hit = cache.get(key);
  if (hit && hit.expiresAt > Date.now()) return hit.data as T;
  const data = await load();
  cache.set(key, { data, expiresAt: Date.now() + CACHE_MS });
  return data;
}

/** Reads one document, or null when it does not exist. */
export async function getDocument(collection: string, id: string): Promise<FirestoreDoc | null> {
  // Not cached: ids come from the URL, so unknown ones could fill the memory
  const document = await request<RestDocument>(`${collection}/${encodeURIComponent(id)}`);
  return document && decodeDocument(document);
}

/** Reads every document in a collection. */
export function getCollection(collection: string): Promise<FirestoreDoc[]> {
  return cached(collection, async () => {
    const documents: FirestoreDoc[] = [];
    let pageToken = '';
    do {
      const query = new URLSearchParams({ pageSize: '300', ...(pageToken && { pageToken }) });
      const page = await request<{ documents?: RestDocument[]; nextPageToken?: string }>(`${collection}?${query}`);
      documents.push(...(page?.documents ?? []).map(decodeDocument));
      pageToken = page?.nextPageToken ?? '';
    } while (pageToken);
    return documents;
  });
}
