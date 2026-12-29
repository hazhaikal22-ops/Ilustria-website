# ILUSTRIA Firestore Security Specification

## 1. Data Invariants
1. **Default-Deny Catch-All**: All Firestore paths are denied by default unless explicitly permitted.
2. **Owner-Only Write Access (RBAC)**:
   - Only an authenticated, email-verified administrator (`request.auth.token.email == '2024545307@student.uitm.edu.my' && request.auth.token.email_verified == true`, OR an existing `/admins/{uid}` document for a verified user) may create, update, or delete site configuration, per-page content/styles/layout, tutorial videos, or admin records.
   - Regular visitors and students can read public educational content (`site_config/theme`, `site_pages/{pageId}`, `tutorial_videos/{videoId}`) and interact locally in the browser, but cannot write to Firestore.
3. **PII Isolation**:
   - No personal email addresses or student data are stored in `site_config`, `site_pages`, or `tutorial_videos`.
   - `/admins/{adminUid}` contains email metadata and is strictly restricted to the matching signed-in owner or an existing verified admin (`list` is completely disabled).
4. **Document ID Hardening**:
   - Single-document operations validate document IDs with `isValidId(id)` (`^[a-zA-Z0-9_\-]+$`, max 128 chars), and `site_pages` strictly restricts `{pageId}` to the 9 known ILUSTRIA page IDs.
5. **Strict Schema & Size Limits**:
   - Every string field enforces `.size()` limits.
   - Every `create` verifies `keys().hasAll(...)` and `keys().hasOnly(...)` to block shadow fields.
   - Every `update` validates the entity schema and restricts mutations via `incoming().diff(existing()).affectedKeys().hasOnly(...)`.
   - Timestamps (`createdAt`, `updatedAt`) strictly match `request.time`.
   - `ownerId` and `createdAt` on `tutorial_videos` are immutable after creation; `pageId` on `site_pages` is immutable after creation.
6. **Safe Video URLs**:
   - Tutorial video URLs must begin with `https://` and stay within 1000 characters, and `videoType` must be one of `youtube`, `gdrive`, or `direct`.

## 2. The "Dirty Dozen" Attack Payloads (All Must Be Denied)
1. **Anonymous Page Edit** (`UPDATE /site_pages/home`, no auth): Visitor tries to alter hero text or colors without signing in. -> `PERMISSION_DENIED`.
2. **Student Account Page Edit** (`UPDATE /site_pages/home`, auth email `student@gmail.com`, `email_verified: true`): Signed-in non-admin tries to edit content. -> `PERMISSION_DENIED`.
3. **Unverified Admin Email Spoof** (`UPDATE /site_config/theme`, email `2024545307@student.uitm.edu.my`, `email_verified: false`): Attacker attempts spoofing without email verification. -> `PERMISSION_DENIED`.
4. **Shadow Field Injection on Video** (`CREATE /tutorial_videos/vid_1`, valid admin + extra field `isOfficial: true`): Blocked by `keys().hasOnly(...)`. -> `PERMISSION_DENIED`.
5. **Owner Spoofing on Video** (`CREATE /tutorial_videos/vid_2`, valid admin + `ownerId: "someone-else-uid"`): Blocked by `ownerId == request.auth.uid`. -> `PERMISSION_DENIED`.
6. **Unsafe JavaScript Video URL** (`CREATE /tutorial_videos/vid_3`, valid admin + `url: "javascript:alert(1)"`): Blocked by `^https://.+` regex. -> `PERMISSION_DENIED`.
7. **HTTP Insecure Video URL** (`CREATE /tutorial_videos/vid_4`, valid admin + `url: "http://example.com/v.mp4"`): Blocked by `^https://.+` regex. -> `PERMISSION_DENIED`.
8. **Backdated Timestamp Poisoning** (`CREATE /tutorial_videos/vid_5`, valid admin + `createdAt: "2020-01-01T00:00:00Z"`): Blocked by `createdAt == request.time`. -> `PERMISSION_DENIED`.
9. **Immutable Field Overwrite** (`UPDATE /tutorial_videos/vid_1`, valid admin + changing `ownerId` or `createdAt`): Blocked by immutability check and `affectedKeys().hasOnly(...)`. -> `PERMISSION_DENIED`.
10. **Invalid Page ID Injection** (`CREATE /site_pages/malicious_page`, valid admin): Blocked by `isValidPageId(pageId)`. -> `PERMISSION_DENIED`.
11. **ID Poisoning (Oversized / Special Chars)** (`CREATE /tutorial_videos/../../evil`, valid admin): Blocked by `isValidId(videoId)`. -> `PERMISSION_DENIED`.
12. **PII Listing / Admin Self-Elevation** (`LIST /admins` or `CREATE /admins/{selfUid}` as non-admin): Blocked by `allow list: if false;` and `isAdmin()`. -> `PERMISSION_DENIED`.

## 3. Verification Strategy
- Static analysis via `npx eslint DRAFT_firestore.rules` (using `@firebase/eslint-plugin-security-rules` flat/recommended) and final `npx eslint firestore.rules`.
- Manual Red Team Audit checking all 12 scenarios against every `match` block before deploying via `fax.DeployRules`.
