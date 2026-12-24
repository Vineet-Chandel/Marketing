# ExamShelf

> A syllabus-aligned notes marketplace and secure reader for **AKTU** engineering students, built with **AH Tutorials**.
> `https://examshelf.in` · Blueprint v2.0 · TypeScript end to end

**Contents:** [1 Overview](#1-overview) · [2 Tech Stack](#2-tech-stack) · [3 Architecture](#3-architecture) · [4 Features](#4-features) · [5 Data Model](#5-data-model) · [6 API](#6-api) · [7 Security](#7-security) · [8 Infrastructure, Cost and Scale](#8-infrastructure-cost-and-scale) · [9 Repository and Config](#9-repository-and-config) · [10 CI/CD and Operations](#10-cicd-and-operations) · [11 Launch Checklist](#11-launch-checklist) · [12 Roadmap](#12-roadmap) · [13 Decisions and Assumptions](#13-decisions-and-assumptions)

---

## 1. Overview

### Idea
Unit-wise notes, one-shots, solved PYQs and formula sheets for AKTU, sold or read free online, linked to AH Tutorials lecture videos.

### Problem
- Study material is scattered across chats and drives, with uneven quality and no link to the AKTU syllabus.
- Students cannot preview a note before paying.
- Creators have no safe way to sell PDFs without them being re-shared.

### USP
- **Syllabus-first:** browse by branch, semester, subject and unit; search by code (`BCS-401`) or short name (`DBMS`).
- **Try before you buy:** free notes in a view-only reader; 1-2 page preview of paid notes.
- **Fair bundles:** prorated pricing, so a student never pays twice for a note they own.
- **Video-linked:** every note can embed its AH Tutorials lecture.
- **Protected delivery:** no public PDF URLs, 60-second download links, per-user quotas.
- **Instant unlock** via Razorpay (UPI, cards, netbanking).

### Users
| Role | Can do |
| :-- | :-- |
| **Student** | Sign up, search, read free notes, preview, buy (single, cart, bundle), download purchases, view receipts |
| **Admin** (founder only) | Upload and publish notes, manage bundles, taxonomy, coupons, users, orders; view analytics and audit logs |

### Scope
| In v1 | Later |
| :-- | :-- |
| Email/password, Google, GitHub login; admin passkey + TOTP | Multi-admin and teacher roles, revenue share |
| Catalog, hybrid search, AKTU taxonomy managed from admin | Multi-university storefront |
| Free reader, paid preview, 60 s signed downloads | Per-buyer dynamic watermarking |
| Buy Now, cart, bundles with proration, coupons | Referral codes, subscriptions |
| Razorpay checkout and webhooks, in-app receipts | Refund tooling in admin, GST invoices |
| Resend emails (OTP, reset, receipt, alerts) | Managed queue (SQS) for email and jobs |
| Admin analytics, audit logs | Live visitor presence |

Target scale: **10k students** at launch and after 12 months.

---

## 2. Tech Stack

| Layer | Choice | Notes |
| :-- | :-- | :-- |
| Language | TypeScript everywhere | Zod schemas shared across apps |
| Public pages | **Next.js** (App Router) | Home, catalog, note, bundle, legal: SEO matters here |
| Student app | **React + Vite** SPA, Tailwind, TanStack Query, `pdfjs-dist` | Served as static files under `/app` |
| Admin app | Separate React + Vite build on a secret path | Admin code is never shipped to students |
| API | **Node 22 + Express 5** + Zod + Pino | One stateless service |
| Database | **MongoDB Atlas** (AWS Mumbai) + Mongoose | M0 free to start, M10 once money flows |
| Search | Atlas Search (text + fuzzy) | No separate search server |
| Cache, limits, tokens | **Redis 7** (container, AOF on) | See section 3 |
| File storage | **S3** private bucket (PDFs) + public bucket behind **CloudFront** (banners, previews) | IAM role, no static keys |
| Auth | Own JWT + refresh tokens; OAuth (Google, GitHub); WebAuthn + TOTP for admin | `jose`, `argon2`, `@simplewebauthn/server`, `otplib` |
| Payments | **Razorpay** Standard Checkout + signed webhooks | Auto-capture ON |
| Email | **Resend** | OTP, reset, receipts, alerts |
| Hosting | One **EC2 t4g.small** (Mumbai), Docker Compose, **Caddy** | Auto HTTPS, reverse proxy |
| Edge | **Cloudflare** free (DNS, proxy, WAF, rate rules) | Origin accepts Cloudflare IPs only |
| CI/CD | GitHub Actions, GHCR, AWS SSM deploy | No open SSH port |
| Monitoring | UptimeRobot + Sentry (free tiers), `/api/health` | |

---

## 3. Architecture

```text
Browser
  │ HTTPS
Cloudflare (DNS, WAF, rate rules)
  │ only Cloudflare IPs reach the origin
EC2 t4g.small, ap-south-1, Docker Compose
  ├─ Caddy ── TLS, security headers, static /app and admin build
  │    ├─ /api/*  ─▶ API (Express, :4000) ─▶ Redis (local)
  │    └─ /*      ─▶ Web (Next.js, :3000)
  │
API ─▶ MongoDB Atlas │ S3 (private PDFs) │ Razorpay │ Resend
Browser ─▶ CloudFront (cdn.examshelf.in) ─▶ S3 public (banners, previews)
```

**Redis holds:** refresh-token hashes, email OTPs, rate-limit and download counters, catalog cache (60 s, invalidated on admin writes). Persistence is on, so a restart does not log everyone out; losing Redis only forces a re-login.

### Core flows

**Free read (view only)**
1. `GET /api/reader/:noteId` checks session, `isFree` and `published`.
2. API streams the PDF from S3 with `Cache-Control: private, no-store`.
3. `pdf.js` paints pages on a `<canvas>`; no download or print controls.

**Paid download**
1. `POST /api/downloads/:noteId` checks suspension and entitlement.
2. An atomic Redis script enforces **5 per hour per note** and **15 per day per user**.
3. API writes a `downloads` audit row and returns a **60-second** S3 presigned URL (`attachment`).

**Checkout**
1. `create-order` prices the order on the server and creates a Razorpay order.
2. Browser pays in Razorpay Checkout.
3. Two unlock paths, both idempotent: `verify` (fast) and the webhook (guaranteed).
4. Both call `fulfillOrder()`, one atomic Mongo transaction.

---

## 4. Features

### 4.1 Authentication

| Item | Rule |
| :-- | :-- |
| Methods | Email + password (argon2id, email OTP verification), Google, GitHub (OAuth code flow with PKCE and `state`) |
| Account linking | Only by **verified** email, on both sides |
| Session | 15-minute access JWT in an `httpOnly`, `SameSite=Lax` cookie; 30-day opaque refresh token, stored hashed in Redis, **rotated on every use**, reuse revokes the whole family |
| CSRF | Mutating requests must pass an `Origin` check |
| Abuse | Redis limits on login, OTP and reset; suspended users blocked everywhere |
| Admin | Allow-listed email + **passkey** (user verification required) + **TOTP**; session is 30 min idle, 8 h max, no refresh |
| Admin setup | Enrol at least 2 passkeys and 1 TOTP. Lost devices: recover with a server-side CLI script (needs AWS SSM access) |

### 4.2 Catalog and Search
- Taxonomy (branch, semester, subject, tags) is edited in admin and takes effect immediately.
- One endpoint combines filters (`branch`, `sem`, `subject`, `type`, `pricing`) with free text via **Atlas Search**: weighted title, tags, description, subject name and code, fuzzy matching, exact tag match for `OS`, `COA`, `DBMS`.
- Notes with no branch are common to all branches.

### 4.3 Reader and Downloads
| | Free note | Paid note |
| :-- | :-- | :-- |
| Login | Required | Required |
| View | Full note in canvas reader | 1-2 page preview, then full PDF after purchase |
| Download | No | Yes: 60 s signed link, quotas applied |
| Watermark | AH Tutorials mark embedded in the PDF | Same |

> No browser can stop screenshots. Controls prevent casual saving; the embedded watermark, account-bound logs and suspension under the Terms are the real deterrents.

### 4.4 Commerce

**Money rules:** integer paise only; the server ignores any client price; minimum order is 100 paise.

**Proration** (per bundle, `B` = bundle price, `p` = note price):
```text
S_total   = sum p(all notes in bundle)
S_unowned = sum p(notes the student does not own)
payable   = min(S_unowned, round(B × S_unowned / S_total))
```
If nothing is unowned, purchase is blocked ("already in your Library").
*Example:* 4 notes × ₹50, bundle ₹140, one already owned → `min(150, round(140 × 150 / 200))` = **₹105**.

**Overlapping bundles in one order** use a "covered" set:
```ts
export function priceOrder(bundles: Bundle[], notes: Note[], owned: Set<string>): Line[] {
  const covered = new Set(owned);
  const lines: Line[] = [];
  for (const b of bundles) {                         // in cart order
    const unowned = b.notes.filter((n) => !covered.has(n.id));
    if (unowned.length) {
      const sTotal = sum(b.notes), sUnowned = sum(unowned);
      const payable = Math.min(sUnowned, Math.round((b.pricePaise * sUnowned) / sTotal));
      lines.push({ type: "bundle", id: b.id, originalPaise: b.pricePaise, finalPaise: payable });
    }
    b.notes.forEach((n) => covered.add(n.id));       // all bundle notes now covered
  }
  for (const n of notes) {                           // then single notes
    if (covered.has(n.id)) continue;
    lines.push({ type: "note", id: n.id, originalPaise: n.pricePaise, finalPaise: n.pricePaise });
    covered.add(n.id);
  }
  return lines;                                      // empty => reject "nothing_to_purchase"
}
```

**Cart rules**
- Adding a bundle removes its individual notes from the cart.
- Adding a note already in a cart bundle, or already owned, is rejected.

**Coupons**
- Apply after proration. `percentage` is capped by `maxDiscountPaise`; `fixed_paise` is capped by the subtotal.
- Discount never takes the total below 100 paise. No 100%-off coupons; free items are `isFree` notes.
- Limits are checked at order creation. A paid order is **always** fulfilled, so a limited coupon can overshoot by the number of in-flight unpaid orders (accepted trade-off).

**Fulfillment** (one atomic claim, safe if the webhook and `verify` race):
```ts
export async function fulfillOrder(p: { razorpayOrderId: string; paymentId: string; amountPaise: number; currency: string }) {
  const session = await mongoose.startSession();
  try {
    return await session.withTransaction(async () => {
      const order = await Order.findOneAndUpdate(
        { razorpayOrderId: p.razorpayOrderId, status: "created", totalPaise: p.amountPaise, currency: p.currency },
        { $set: { status: "paid", razorpayPaymentId: p.paymentId, paidAt: new Date() } },
        { session, new: true },
      );
      if (!order) {
        const o = await Order.findOne({ razorpayOrderId: p.razorpayOrderId }).session(session);
        if (o?.status === "paid") return { status: "already_paid" };
        throw new Error("fulfill_rejected"); // missing, refunded, or amount/currency mismatch
      }
      const noteIds = await expandToNoteIds(order.items, session);
      await Entitlement.bulkWrite(
        noteIds.map((noteId) => ({
          updateOne: {
            filter: { userId: order.userId, noteId },
            update: { $setOnInsert: { orderId: order._id, grantedAt: new Date() } },
            upsert: true,
          },
        })),
        { session },
      );
      if (order.couponId) {
        const r = await Redemption.updateOne(
          { couponId: order.couponId, orderId: order._id },
          { $setOnInsert: { userId: order.userId, at: new Date() } },
          { upsert: true, session },
        );
        if (r.upsertedCount) await Coupon.updateOne({ _id: order.couponId }, { $inc: { usedCount: 1 } }, { session });
      }
      await Cart.updateOne({ userId: order.userId }, { $set: { items: [] } }, { session });
      return { status: "fulfilled", orderNumber: order.orderNumber };
    });
  } finally {
    await session.endSession();
  }
}
```

### 4.5 Admin Portal
- **Modules:** Analytics, Notes and uploads, Bundles, Taxonomy, Coupons, Users and orders, Audit logs.
- **Upload flow:** presigned `PUT` (120 s, size cap) → `finalize` validates size and the `%PDF-` header, reads page count, then allows publishing.
- **Analytics** (Mongo aggregations, cached 60 s): active in 15 min, DAU/MAU, signups, revenue (today, 7 d, 30 d, all), paid vs unpaid orders, bundle vs single split, top notes, coupon cost.
- Every admin write creates an `auditLogs` row. Admin text is always rendered as text, never HTML.

### 4.6 Email (Resend)
Verification OTP, password reset, order receipt, admin alerts (failed webhook, fulfillment error). Domain verified with SPF, DKIM, DMARC. Sends retry 3 times with backoff; OTP resends are rate-limited. No queue in v1.

### 4.7 UI and Compliance
- **Design:** light "academic notebook" look. Paper `#FAF9F6`, ink `#18181B`, cobalt `#1D4ED8` for CTAs, emerald `#15803D` for free and owned, amber `#B45309` for combos, rose `#BE123C` for errors. Fonts: Newsreader (headings), Plus Jakarta Sans (body), JetBrains Mono (codes, prices).
- **Screens:** Home, Catalog, Note detail (preview, syllabus, AH Tutorials embed, terms above Buy), Bundle detail (savings box), Library (purchases, receipts), Cart, Reader.
- **Razorpay KYC pages:** Privacy Policy, Terms, Refund Policy (non-refundable digital goods, except duplicate payment or non-delivery), Shipping and Delivery (instant digital), Contact (support email, Kanpur, Uttar Pradesh).

---

## 5. Data Model

MongoDB, Mongoose, 16 collections. Money is integer paise. IDs are ObjectIds.

| Collection | Key fields | Indexes |
| :-- | :-- | :-- |
| `users` | email, emailVerified, name, avatarUrl, passwordHash?, providers[], role (`student`/`admin`), suspended, lastSeenAt, admin{passkeys[], totpSecretEnc} | `email` unique; `providers.provider+providerId` unique sparse |
| `branches` | code, name, active, sortOrder | `code` unique |
| `semesters` | number, year, label, active | `number` unique |
| `subjects` | code, name, slug, branchId?, semester, active | `slug` unique; `code+semester` unique |
| `notes` | slug, title, description, syllabus[], subjectId, branchId?, semester, resourceType, tags[], isFree, pricePaise, mrpPaise?, pageCount, fileSize, bannerKey, sampleKey?, youtubeUrl?, published, viewCount | `slug` unique; `(subjectId, published)`; Atlas Search index |
| `noteFiles` | noteId, key (private S3), downloadName, sha256 | `noteId` unique |
| `bundles` | slug, title, description, bannerKey, noteIds[], pricePaise, published | `slug` unique |
| `coupons` | code (upper), type, value, maxDiscountPaise?, minOrderPaise, maxTotalUses?, maxPerUser, usedCount, startsAt, expiresAt?, active | `code` unique |
| `couponRedemptions` | couponId, userId, orderId, at | `couponId+orderId` unique |
| `carts` | userId, items[{type, refId, addedAt}] | `userId` unique |
| `orders` | orderNumber, userId, status, items[{type, refId, title, originalPaise, finalPaise}], subtotalPaise, prorationDiscountPaise, couponId?, couponDiscountPaise, totalPaise, currency, razorpayOrderId, razorpayPaymentId?, paidAt? | `razorpayOrderId` unique; `razorpayPaymentId` unique sparse; `(userId, createdAt)` |
| `entitlements` | userId, noteId, orderId? (null if granted by admin), grantedAt | **`userId+noteId` unique** |
| `downloads` | userId, noteId, orderId, ip, ua, at | `(userId, at)`; TTL 180 days |
| `paymentEvents` | eventId, type, razorpayOrderId, razorpayPaymentId, amountPaise, status, receivedAt (no PII) | `eventId` unique |
| `auditLogs` | adminId, action, target, meta, at | `at` |
| `counters` | `_id` (e.g. `order`), seq | order numbers `EXS-2026-001001` via `$inc` |

**Rules**
- The private PDF key lives only in `noteFiles`. No public endpoint or default projection ever reads it.
- Orders are never edited after payment except to mark a refund.

---

## 6. API

Zod validates every body, query and param. Errors return `{ error, code }`. All `/api/*` responses carry `Cache-Control: no-store`. `/api/hq/*` returns a bare **404** for everyone who is not an authenticated admin.

| Endpoint | Method | Access | Purpose |
| :-- | :-- | :-- | :-- |
| `/api/health` | GET | Public | DB + Redis ping for uptime monitor |
| `/api/auth/register`, `/verify-email`, `/login`, `/refresh`, `/logout`, `/forgot-password`, `/reset-password` | POST | Public | Email/password flows |
| `/api/auth/google`, `/google/callback`, `/github`, `/github/callback` | GET | Public | OAuth flows |
| `/api/me` | GET | User | Current profile |
| `/api/catalog/search` | GET | Public | `?q&branch&sem&subject&type&pricing&page` |
| `/api/catalog/taxonomy` | GET | Public | Branches, semesters, subjects (cached) |
| `/api/notes/:slug`, `/api/bundles/:slug` | GET | Public | Details (never includes file keys) |
| `/api/bundles/:id/price` | GET | User | Live prorated price and owned notes |
| `/api/cart` | GET, POST, DELETE | User | Cart with pricing |
| `/api/coupons/validate` | POST | User | Preview a coupon |
| `/api/checkout/create-order` | POST | User | Price on server, create Razorpay order |
| `/api/checkout/verify` | POST | Order owner | Verify signature, confirm capture with Razorpay, fulfill |
| `/api/webhooks/razorpay` | POST | HMAC | `payment.captured`, `order.paid` |
| `/api/reader/:noteId` | GET | User | Stream free PDF |
| `/api/downloads/:noteId` | POST | Entitled | 60 s signed URL |
| `/api/library`, `/api/orders`, `/api/orders/:number` | GET | User | Purchases, history, receipt |
| `/api/hq/auth/*` | POST | Admin allow-list | Passkey and TOTP steps |
| `/api/hq/upload-url`, `/notes`, `/notes/finalize`, `/bundles`, `/taxonomy`, `/coupons`, `/users`, `/orders`, `/analytics`, `/audit` | various | Admin | Content and operations |

**Webhook rules:** use `express.raw()` so the signature covers the exact bytes; reject bad signatures with 400; store a `paymentEvents` row; return 500 on fulfillment failure so Razorpay retries.
```ts
const expected = createHmac("sha256", WEBHOOK_SECRET).update(rawBody).digest();
const given = Buffer.from(signatureHex, "hex");
const ok = given.length === expected.length && timingSafeEqual(expected, given); // length check first
```
`verify` also checks `HMAC(orderId|paymentId, KEY_SECRET)`, order ownership, and fetches the payment from Razorpay (`status === "captured"`; amount and currency come from Razorpay, never the browser). If still `authorized`, it answers `pending` and the webhook finishes the job.

**Rate limits** (Cloudflare edge plus Redis in the app): search 60/min/IP, reader 30/min/IP, checkout 20/min/IP, login 10 per 15 min per IP+email, admin 10/min/IP.

---

## 7. Security

| Area | Controls |
| :-- | :-- |
| **Files** | S3 buckets have Block Public Access on. Full PDFs are served only via API stream or 60 s presigned URL. Public bucket is reachable only through CloudFront (OAC). Versioning on the private bucket. |
| **Auth** | argon2id, rotating refresh tokens with reuse detection, `httpOnly` cookies, Origin check, verified-email linking, Redis rate limits, no secrets in JWTs. |
| **Payments** | Server-side prices; HMAC on webhook and verify; ownership check; Razorpay capture check; amount and currency matched inside the fulfillment claim; idempotent under unique indexes. |
| **Downloads** | Entitlement check, atomic quotas, signed 60 s links, IP and user-agent audit log, suspension for piracy. |
| **Admin** | Passkey + TOTP; 404 on every failure; secret path (a speed bump only); separate build; audit log on every write; MFA claim re-checked in every `/api/hq` handler. |
| **Uploads** | Admin only, size cap, `%PDF-` check, patched `pdfjs-dist` with `isEvalSupported: false`. |
| **Browser** | HSTS, `nosniff`, `frame-ancestors 'none'`, strict CSP (section 8), no `dangerouslySetInnerHTML` (lint), all user and admin text escaped. |
| **Infra** | Security group allows 443 from Cloudflare ranges only; no SSH (use SSM Session Manager); IAM instance role scoped to the three buckets; Atlas IP allow-list set to the Elastic IP; secrets only in the server `.env` (mode 600) and GitHub secrets. |
| **Supply chain** | Lockfile with `--frozen-lockfile`, `pnpm audit` in CI, Dependabot, secret scanning, pinned base images. |
| **Privacy** | Logs never contain tokens, signatures, OTPs or card/UPI data. Payment events store ids and amounts only. |

**Rotate at least yearly, or on any suspicion:** Razorpay secrets, JWT secret, admin path, backup passphrase, Atlas and Resend keys.

---

## 8. Infrastructure, Cost and Scale

**Server:** one EC2 `t4g.small` (2 GB) in `ap-south-1` with an Elastic IP. Four containers: `edge` (Caddy + static builds), `web`, `api`, `redis`.

`deploy/docker-compose.yml`
```yaml
services:
  edge:
    image: ghcr.io/OWNER/examshelf-edge:latest
    ports: ["80:80", "443:443"]
    env_file: .env
    volumes: [caddy_data:/data]
    depends_on: [web, api]
    restart: always
  web:
    image: ghcr.io/OWNER/examshelf-web:latest
    env_file: .env
    restart: always
  api:
    image: ghcr.io/OWNER/examshelf-api:latest
    env_file: .env
    depends_on: [redis]
    restart: always
  redis:
    image: redis:7-alpine
    command: ["redis-server", "--appendonly", "yes", "--maxmemory", "256mb", "--maxmemory-policy", "noeviction"]
    volumes: [redis_data:/data]
    restart: always
volumes: { caddy_data: {}, redis_data: {} }
```

`deploy/Caddyfile` (built into the `edge` image together with the `/app` and admin builds)
```caddy
examshelf.in, www.examshelf.in {
  encode zstd gzip
  header {
    Strict-Transport-Security "max-age=63072000; includeSubDomains; preload"
    X-Content-Type-Options nosniff
    X-Frame-Options DENY
    Referrer-Policy strict-origin-when-cross-origin
    Permissions-Policy "camera=(), microphone=(), geolocation=(), payment=(self)"
    Cross-Origin-Opener-Policy same-origin-allow-popups
    Content-Security-Policy "default-src 'self'; script-src 'self' 'unsafe-inline' https://checkout.razorpay.com; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob: https://cdn.examshelf.in https://i.ytimg.com https://lh3.googleusercontent.com https://avatars.githubusercontent.com; font-src 'self' data:; frame-src https://api.razorpay.com https://checkout.razorpay.com https://www.youtube-nocookie.com; connect-src 'self' https://api.razorpay.com https://lumberjack.razorpay.com https://cdn.examshelf.in https://*.s3.ap-south-1.amazonaws.com; worker-src 'self' blob:; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'"
  }
  handle /api/* { reverse_proxy api:4000 }
  handle /app/* { root * /srv; try_files {path} /app/index.html; file_server }
  handle /{$ADMIN_PATH}/* { root * /srv; try_files {path} /{$ADMIN_PATH}/index.html; file_server }
  handle { reverse_proxy web:3000 }
}
```
Test a full Razorpay payment with the browser console open; CSP errors show up there. Set Cloudflare SSL to **Full (strict)**. Point `cdn.examshelf.in` at CloudFront with DNS-only (grey cloud).

### Monthly cost (estimates; confirm in the AWS Pricing Calculator)
| Item | Cost |
| :-- | :-- |
| EC2 `t4g.small` + disk + Elastic IP | about $13-17 |
| S3 + CloudFront (low traffic) | about $1-3 |
| Atlas M0, Cloudflare, Sentry, UptimeRobot | $0 |
| Resend | $0 on free tier; check its daily send cap before launch |
| **Total at launch** | **about $14-20** |
| Atlas M10 (upgrade once revenue starts) | about $55-60 |
| Razorpay | about 2% per transaction plus GST on the fee |
| Domain | about ₹1,000 per year |

AWS credits of about $100 should cover roughly 5-7 months of the launch setup. Check the credit expiry date.

### Scale path (no rewrites)
| Stage | Setup | Move when |
| :-- | :-- | :-- |
| 1. Launch | One EC2, Atlas M0, Redis container | Day one |
| 2. Growth | Atlas M10, larger EC2, daily backups | First real sales or M0 limits reached |
| 3. Scale | ECS Fargate, ElastiCache, SQS for email and jobs, CloudFront signed URLs for free reads | Sustained load or need for zero-downtime deploys |

**Watch-points:** Atlas M0 is 512 MB and shared; one server is one failure point (hence backups and alerts); free reads stream through the server, so EC2 data transfer is the first cost to grow, which stage 3 removes.

---

## 9. Repository and Config

```text
examshelf/
├─ apps/
│  ├─ web/        Next.js: public SEO pages
│  ├─ app/        React + Vite student app (base /app/)
│  ├─ admin/      React + Vite admin app (base /<ADMIN_PATH>/)
│  └─ api/        Express API
│     └─ src/modules/  auth, catalog, cart, pricing, coupons, checkout, webhooks,
│                      reader, downloads, library, hq
├─ packages/shared/    Zod schemas and types
├─ deploy/             docker-compose.yml, Caddyfile, edge.Dockerfile
├─ .github/workflows/  ci.yml, deploy.yml
├─ docs/runbook.md, docs/restore.md
├─ pnpm-workspace.yaml, package.json ("packageManager" set), .env.example
```

`.env.example` (validated by a Zod schema at boot; the API refuses to start on missing or weak values)
```bash
NODE_ENV=production
APP_URL=https://examshelf.in
ADMIN_PATH=hq-replace-with-16-random-hex
ADMIN_EMAIL=founder@example.com

MONGODB_URI=
REDIS_URL=redis://redis:6379

JWT_SECRET=                 # 32+ random bytes
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
GITHUB_CLIENT_ID=
GITHUB_CLIENT_SECRET=

AWS_REGION=ap-south-1
S3_PRIVATE_BUCKET=examshelf-private
S3_PUBLIC_BUCKET=examshelf-public
CDN_URL=https://cdn.examshelf.in

RAZORPAY_KEY_ID=
RAZORPAY_KEY_SECRET=
RAZORPAY_WEBHOOK_SECRET=

RESEND_API_KEY=
MAIL_FROM="ExamShelf <no-reply@examshelf.in>"
```
Only `NEXT_PUBLIC_*` and `VITE_*` values reach the browser (`NEXT_PUBLIC_APP_URL`, `VITE_RAZORPAY_KEY_ID`, `VITE_CDN_URL`). No AWS keys: the instance role supplies credentials.

---

## 10. CI/CD and Operations

**CI (`ci.yml`, every PR and push to `main`):** install with the frozen lockfile → lint → typecheck → tests → `pnpm audit --prod --audit-level=high` → build. Protect `main` with a required CI check.

**Deploy (`deploy.yml`, on green `main`):**
1. Build `edge`, `web`, `api` images and push to GHCR.
2. Authenticate to AWS with GitHub OIDC (no stored AWS keys).
3. Run `docker compose pull && docker compose up -d` on the server through **SSM Run Command**.

**Required unit tests:** proration (worked example, nothing owned, everything owned, rounding, overlapping bundles, single note already covered), coupon rules and the 100-paise floor, webhook signature (including length mismatch), download quota under parallel requests.

**Backups (weekly, then daily once revenue starts)**
```bash
docker run --rm mongo:7 mongodump --uri="$MONGODB_URI" --gzip --archive \
 | gpg --batch --yes --pinentry-mode loopback --symmetric --cipher-algo AES256 --passphrase-file /root/.backup_pass \
 | aws s3 cp - "s3://examshelf-backups/db/examshelf-$(date -u +%F).gpg"
```
Backups bucket has a 60-day lifecycle rule. Verify that `mongodump` works on your Atlas tier. **Restore drill** before launch and quarterly: decrypt → `mongorestore` into a scratch cluster → confirm a test order and entitlement exist; record the commands in `docs/restore.md`. Keep original PDFs in your own storage too: database backups do not include them.

**Monitoring:** UptimeRobot on `/api/health` with alerts; Sentry for API and web; Resend alert email on webhook or fulfillment failure.

**Runbook (short)**
| Incident | Action |
| :-- | :-- |
| Secret leaked | Rotate it, redeploy, review `orders`, `downloads` and `auditLogs` for the exposure window |
| Admin compromise | Revoke admin sessions, rotate `ADMIN_PATH` and `JWT_SECRET`, re-enrol passkeys and TOTP, review `auditLogs` |
| PDF leak | Query `downloads` for the note, suspend accounts, replace the S3 object under a new key, update `noteFiles` |
| Paid but not unlocked | Check Razorpay webhook log and `paymentEvents`, redeliver (fulfillment is idempotent) or run `fulfillOrder` from a script |
| Data loss | New Atlas cluster, restore latest backup, update `MONGODB_URI` |

---

## 11. Launch Checklist

Do not take real payments until every box is checked.

**Accounts and infra**
- [ ] 2FA or passkeys on Google, GitHub, AWS, Atlas, Cloudflare, Razorpay, Resend and the domain registrar
- [ ] S3: Block Public Access on both buckets; CloudFront OAC for public; CORS for admin upload; direct URL guesses return 403
- [ ] Security group: 443 from Cloudflare only; no open SSH; Atlas allow-list is the Elastic IP
- [ ] Resend domain verified (SPF, DKIM, DMARC); OTP email lands in the inbox
- [ ] Razorpay live keys set, auto-capture ON, webhook registered for `payment.captured` and `order.paid`, KYC approved
- [ ] Uptime alert, Sentry and weekly backup running; restore drill done

**Security tests**
- [ ] Anonymous and student requests to `/api/hq/*` and the admin path return 404; admin without TOTP is refused
- [ ] A student cannot read another user's order, entitlement or receipt
- [ ] Tampered price, coupon or item list in `create-order` does not change the server price
- [ ] Bad webhook signature gives 400; replayed webhook is a no-op; webhook and `verify` racing fulfill once
- [ ] Amount mismatch unlocks nothing
- [ ] Download: 6th request in an hour and 16th in a day return 429; 20 parallel requests never exceed the quota; link dies after 60 s
- [ ] Free reader returns 401 when logged out and 403 for paid notes
- [ ] Refresh-token reuse revokes the session family
- [ ] securityheaders.com grade A; no CSP errors during login, reading, payment and admin upload

**Business**
- [ ] Legal pages and contact details published; terms checkbox enforced before payment
- [ ] Copyright ownership of all uploaded material confirmed
- [ ] GST and invoice requirements reviewed with an accountant
- [ ] One live ₹1 purchase and refund completed

---

## 12. Roadmap

Durations are estimates for one developer; adjust to your launch date.

| Phase | Goal | Deliverables | Exit criteria |
| :-- | :-- | :-- | :-- |
| 0. Foundation (about 1 wk) | Skeleton and pipeline | Monorepo, CI, Compose on EC2, Atlas, S3, Redis, env validation, `/api/health` | Deploys from `main` over HTTPS |
| 1. Auth and admin (about 2 wks) | Content can be managed | All login methods, sessions, admin passkey + TOTP, taxonomy, upload and finalize, audit log | Auth and admin tests pass |
| 2. Catalog and reader (about 1-2 wks) | Students can discover and read | Home, catalog and search, note pages, canvas reader, previews | Free reading works; private bucket unreachable |
| 3. Commerce (about 2 wks) | Paid flow end to end | Cart, bundles and proration, coupons, checkout, webhook, receipts, downloads, library | All commerce tests pass in test mode |
| 4. Hardening (about 1 wk) | Ready for money | Analytics, backups and restore drill, rate limits, legal pages, checklist | Section 11 complete |
| 5. Soft launch (about 2 wks) | Real users, small blast radius | Invite a small AKTU cohort; watch logs, webhooks, support mail daily | No unreconciled payments, no security findings |

**Later:** Atlas M10 and daily backups, per-buyer watermarking, referral codes, refund tooling, GST invoices, multi-admin and revenue share, SQS, ECS migration.

---

## 13. Decisions and Assumptions

| Decision | Reason |
| :-- | :-- |
| MongoDB over Postgres | Your choice (fast reads, easy DynamoDB path). Handled with transactions for payments, unique indexes for entitlements and Atlas Search. Use Atlas, not DocumentDB (partial compatibility). |
| One EC2 + Docker Compose | Lowest cost and effort at 10k students; clear path to ECS |
| Redis as a container | Avoids ElastiCache cost; AOF on; moves to ElastiCache at stage 3 |
| S3 + CloudFront, not Cloudinary | Same cloud, IAM roles, signed URLs for private PDFs; Cloudinary is image-first and may restrict PDF delivery |
| Own auth, no Cognito or Supabase | Free, full control, matches the requested methods |
| Admin passkey + TOTP | Phishing-resistant plus an app code; recovery by server CLI |
| Admin as a separate build | Student bundles never contain admin code |
| No queue, no per-buyer watermark in v1 | Keeps v1 small; both are listed under Later |

**Assumptions to confirm** (change here if wrong)
- Payments use Razorpay Standard Checkout only.
- Admin is the founder only.
- Launch date is flexible; v1 scope above is final.
- AWS credits are in USD; prices above are estimates.

---

*Keep this file as the repo `README.md`. Update section 13 whenever an architectural choice changes.*
