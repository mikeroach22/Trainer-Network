# Trainer App: 6-Week Build Plan

## Calendar Overview

| Week | Dates        | Theme                                       | Friday Check-in |     |
| ---- | ------------ | ------------------------------------------- | --------------- | --- |
| 1    | Mar 2–7      | Handoff, Baseline & Jason Approval          | Mar 7           |     |
| 2    | Mar 9–14     | Payments Build + Media Network Foundation   | Mar 14          |     |
| 3    | Mar 16–21    | Trainer-Facing Media Network UI             | Mar 21          |     |
| 4    | Mar 23–28    | Integration, Admin & Legal Finalization     | Mar 28          |     |
| 5    | Mar 30–Apr 4 | QA, Testing & Pilot Campaign                | Apr 4           |     |
| 6    | Apr 6–11     | App Store Submission, Pilot Review & Launch | Apr 11          |     |

--- 
## Friday Check-in Agenda Template

Each Friday (30–45 min):

1. What shipped this week vs. what was planned?

2. Any blockers or decisions needed?

3. Is the launch date still on track? (If no, what's slipping and who owns recovery?)

4. Priorities for next week confirmed
---

## Week 1 — Mar 2–7: Planning & Baseline

- Complete codebase handoff and get all environments running locally

- Document what's already built vs. what's missing

- Select tracking/attribution platform (impact.com, Upfluence, etc.)

- Select payment provider (Stripe, Adyen, etc.)

- Initiate accounts with both platforms

- Define the campaign data model (how campaigns, trainers, and payouts relate)

- Define campaign tiers and pricing (Gold / Platinum, reach targets, cost)

- Draft legal documents: Trainer Contractor Agreement, FTC disclosure guidelines

- Get Jason's formal approval on the plan and budget

Friday Mar 7: Jason approval secured. All decisions locked. Ready to build.

---

## Week 2 — Mar 9–14: Payments + Campaign Admin

- Complete payment provider onboarding (KYC, API keys, test mode live)

- Build payout logic: sale → commission split → payout trigger

- Connect payment provider to Shopify order webhooks

- Build trainer earnings screen (balance, payout history)

- Set up tracking platform account and connect to Shopify

- Confirm tracking platform API can generate unique links per trainer

- Build campaign data model in Firestore

- Build internal campaign admin tool: create campaigns, assign trainers, set deliverables and payout

Friday Mar 14: Payments working in test mode. Admin can create and assign a campaign.

---

## Week 3 — Mar 16–21: Trainer-Facing Campaign UI

- In-app campaign invite screen (brand, deliverables, pay, deadline)

- Accept / decline campaign flow

- Post-acceptance: trainer receives their unique tracking link

- Social account connection (OAuth: Instagram / TikTok)

- In-app legal agreement acceptance (Contractor Agreement + FTC disclosure — required before campaign access)

- Integrate analytics SDK (Mixpanel or Amplitude) to track key events

- Confirm production environment is configured correctly (not just dev/test mode)

Friday Mar 21: A trainer can receive a campaign invite, accept it, connect their social account, agree to legal terms, and get their tracking link.

---

## Week 4 — Mar 23–28: Integration & Operations

- End-to-end test: trainer posts with tracking link → platform records data → payout triggers

- Edge cases: declined campaigns, expired campaigns, failed payouts, refunds

- Confirm how brands will view their campaign results (reach, engagement, attribution)

- Define and document the release process (how updates get built and shipped)

- Document trainer onboarding process (step-by-step)

- Document trainer payment process (how commissions are calculated and distributed)

- Document brand campaign execution process (create → assign → launch → report)

- Establish a customer support channel for trainers and brands

- Finalize and publish all legal docs: Contractor Agreement, FTC guidelines, Privacy Policy, Terms of Service

- Sign contracts with tracking platform and confirm payment provider is live-mode ready

Friday Mar 28: Full flow works end-to-end. All legal docs finalized. Operations documented.

---

## Week 5 — Mar 30–Apr 4: QA & Pilot Campaign

- Full regression testing: auth, bundles, Shopify sync, payments, campaign flow

- Integration testing: tracking platform ↔ app ↔ Shopify

- UAT with 3–5 real beta trainers

- Fix all critical and major bugs

- Create app store assets: screenshots, icons, promotional text (iOS + Android)

- Create App Store Connect listing (iOS) with all metadata

- Create Google Play Console listing (Android) with all metadata

- Link Privacy Policy and Terms of Service in-app and in store listings

- Launch pilot campaign with real brand and real trainers

- Draft launch communications (trainer emails, in-app messages)

Friday Apr 4: All critical bugs fixed. App store listings ready to submit. Pilot campaign live.

---

## Week 6 — Apr 6–11: Submission & Launch

- Submit to App Store (no later than Tuesday Apr 7 to allow review time)

- Submit to Google Play

- Monitor review status and respond to any rejections immediately

- Wrap pilot campaign, pull results report from tracking platform

- Document pilot learnings (reach, engagement, attribution, what worked)

- Confirm brand reporting is working (pilot brand can see their results)

- Final production smoke test once apps are approved

- Send launch communications to trainers

- App is live on both stores

Friday Apr 11: Launch. Pilot results presented. App live on App Store and Google Play.

---
