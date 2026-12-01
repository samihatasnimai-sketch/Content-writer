# WordCraft Security Specification (Phase 0)

## 1. Data Invariants
1. **Admin Authority**: Only verified Google-authenticated users whose email is `samihatasnimai@gmail.com` (`request.auth.token.email_verified == true`) OR whose sanitized email exists in `/admins/{email}` may read/list `/orders`, `/admins`, or write to `/siteSettings`, `/servicePackages`, `/portfolioSamples`, `/testimonials`, `/faqs`.
2. **PII Isolation (`/orders`)**: Client contact details (`clientName`, `clientContact`, `projectDetails`) are strictly private to Admins for `read`, `list`, `update`, and `delete`. Public visitors may only `create` an order/inquiry with `status == 'new'`, `source in ['contact_form', 'package_order']`, and exact server timestamps (`request.time`), without injecting `adminNotes` or spoofed statuses.
3. **Public Storefront Content**: `/siteSettings`, `/servicePackages`, `/portfolioSamples`, `/testimonials`, and `/faqs` are publicly readable (`allow get, list: if true`) so visitors can browse the portfolio and pricing without signing in, while all mutations are strictly restricted to `isAdmin()`.
4. **Immutable Creation Metadata**: `createdAt` cannot be modified after document creation; `createdAt` and `updatedAt` must match `request.time`.
5. **Path & Size Hardening**: Every document ID matches `^[a-zA-Z0-9_-]+$` (`<= 128` chars), and every string and array field has strict `.size()` upper bounds.

## 2. Adversarial "Dirty Dozen" Payloads (Expected: PERMISSION_DENIED)
1. Unauthenticated `list` on `/orders` (PII scraping).
2. Non-admin signed-in user `get` on `/orders/{orderId}` (PII leak).
3. Non-admin signed-in user `create` on `/servicePackages/{id}` (unauthorized pricing edit).
4. Unverified email user claiming `samihatasnimai@gmail.com` with `email_verified: false` (email spoofing).
5. Visitor `create` on `/orders/{id}` with `status: "completed"` (state shortcutting).
6. Visitor `create` on `/orders/{id}` with `source: "admin_manual"` or extra ghost field `isVerified: true` (shadow field injection).
7. Visitor `create` on `/orders/{id}` with forged `createdAt` timestamp not equal to `request.time`.
8. Visitor `create` on `/orders/{id}` with 10,000-character `clientName` (resource exhaustion).
9. Admin `update` on `/orders/{id}` attempting to overwrite `createdAt` (immutable field tampering).
10. Non-admin `create` on `/admins/{id}` attempting to grant themselves admin role (privilege escalation).
11. Unauthenticated `update` on `/siteSettings/main` attempting to change `whatsappBase` (phishing hijack).
12. Path ID injection on `/orders/bad..slash` or 200-char ID (path poisoning).
