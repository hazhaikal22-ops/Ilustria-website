/**
 * Video URL parser for shared Firestore tutorial videos (YouTube, Google Drive,
 * and direct HTTPS MP4/WebM links) plus read-only check for legacy browser-only
 * IndexedDB videos so the admin can migrate them to permanent public links.
 */

const LEGACY_DB_NAME = 'ilustria_video_db_v1';
const LEGACY_STORE_NAME = 'videos';

export type ParsedVideoSource =
  | { kind: 'youtube'; embedUrl: string }
  | { kind: 'gdrive'; embedUrl: string }
  | { kind: 'direct'; src: string }
  | { kind: 'invalid' };

export function parseVideoUrl(rawUrl: string): ParsedVideoSource {
  const url = rawUrl.trim();
  if (!url) return { kind: 'invalid' };

  // Enforce HTTPS for Firestore storage and iframe security
  if (!/^https:\/\//i.test(url)) {
    return { kind: 'invalid' };
  }

  // YouTube formats: watch?v=, youtu.be/, shorts/, embed/
  const ytMatch =
    url.match(
      /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/shorts\/|youtube\.com\/embed\/)([a-zA-Z0-9_-]{11})/
    ) || url.match(/youtube\.com\/watch\?.*&v=([a-zA-Z0-9_-]{11})/);
  if (ytMatch && ytMatch[1]) {
    return {
      kind: 'youtube',
      embedUrl: `https://www.youtube.com/embed/${ytMatch[1]}`,
    };
  }

  // Google Drive share link: /file/d/<id>/... or ?id=<id>
  const driveMatch =
    url.match(/drive\.google\.com\/file\/d\/([a-zA-Z0-9_-]+)/) ||
    url.match(/drive\.google\.com\/open\?id=([a-zA-Z0-9_-]+)/);
  if (driveMatch && driveMatch[1]) {
    return {
      kind: 'gdrive',
      embedUrl: `https://drive.google.com/file/d/${driveMatch[1]}/preview`,
    };
  }

  // Direct HTTPS video link (mp4, webm, ogg, mov, or generic HTTPS media URL)
  return { kind: 'direct', src: url };
}

/**
 * Checks whether the current browser still holds old IndexedDB video blobs
 * uploaded before cloud sync was enabled. Read-only check.
 */
export async function countLegacyLocalVideos(): Promise<number> {
  if (typeof indexedDB === 'undefined') return 0;
  return new Promise((resolve) => {
    try {
      const req = indexedDB.open(LEGACY_DB_NAME);
      let existed = true;
      req.onupgradeneeded = () => {
        // DB didn't exist before; abort so we don't create an empty legacy DB
        existed = false;
        req.transaction?.abort();
      };
      req.onsuccess = () => {
        if (!existed) {
          req.result.close();
          resolve(0);
          return;
        }
        const db = req.result;
        if (!db.objectStoreNames.contains(LEGACY_STORE_NAME)) {
          db.close();
          resolve(0);
          return;
        }
        const tx = db.transaction(LEGACY_STORE_NAME, 'readonly');
        const countReq = tx.objectStore(LEGACY_STORE_NAME).count();
        countReq.onsuccess = () => {
          db.close();
          resolve(Number(countReq.result) || 0);
        };
        countReq.onerror = () => {
          db.close();
          resolve(0);
        };
      };
      req.onerror = () => resolve(0);
    } catch {
      resolve(0);
    }
  });
}
