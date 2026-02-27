# Trainer Media Network — Campaign Feature


---
## 1. Executive Summary

The Trainer Media Network is a paid influencer campaign product built into the Trainer App. It enables Bright.Blue to sell structured brand campaigns to partner companies, executed by a qualified network of personal trainers who act as micro-influencers.

Brands pay an upfront fee for a campaign. In return, their product is promoted by trainers through social media posts, product placement inside trainer-curated client bundles, or both — depending on the campaign tier purchased. Trainers are compensated with a share of the campaign fee and commission on any sales they drive.

This feature is the primary new revenue stream for the platform and the central product being brought to market in the current launch cycle.

---

## 2. Problem Statement

### For Brands

Brands in the health and fitness space want authentic, targeted promotion to engaged gym-goers. Traditional influencer platforms surface unknown creators, require significant discovery effort, and lack direct sales attribution. Brands have no easy way to run a coordinated campaign across a curated network of credible fitness professionals and measure real commercial impact.

### For Trainers

Personal trainers have existing social followings and trusted client relationships but no structured, easy way to monetize that influence. They lack access to brand partnerships and have no mechanism to earn income from promoting products they already believe in.

### For Bright.Blue

Bright.Blue has an existing network of personal trainers embedded in gyms across its machine locations. This network represents untapped media inventory. There is currently no product that packages and sells this reach to brands in a repeatable, scalable way.

---

## 3. Goals

### Business Goals

- Create a new, scalable B2B revenue stream: brand campaign sales

- Package the trainer network as a measurable media product

- Deepen trainer retention and engagement on the platform through earning opportunities

- Provide brands with quantifiable ROI (reach, engagement, sales attribution)

### Product Goals

- Build a campaign management system that enables creation, assignment, tracking, and reporting of brand campaigns

- Build a trainer-facing campaign experience that is simple, transparent, and compliant

- Integrate with a third-party tracking platform to provide reliable attribution data

- Enforce compliance standards (FTC disclosure, contractual obligations) in-product

---

## 4. Success Metrics

|Metric|Definition|
|---|---|
|Trainer acceptance rate|% of invited trainers who accept a given campaign|
|Trainer compliance rate|% of accepted trainers who complete all campaign deliverables|
|Combined campaign reach|Total social audience reached across all participating trainers|
|Engagement rate|Total engagements (likes, comments, shares) / total reach|
|Sales attribution|Shopify orders traced to campaign tracking links or bundle purchases|
|Brand satisfaction|Post-campaign brand feedback score|
|Payout accuracy|% of trainer payouts processed correctly and on time|

---

## 5. Users & Personas

### Trainer (Primary)

A personal trainer on the platform with an active social media presence. They use the app to manage clients, sell bundles, and now, to participate in brand campaigns and earn additional income.

Goals: Earn money from their social influence with minimal friction. Know exactly what's required of them and when.

Frustrations: Complex, unclear campaign requirements. Delayed or opaque payments. Being enrolled in campaigns they don't want to participate in.

---

### Brand (External — sold to by Sales team)

A health, fitness, or lifestyle brand that wants to promote their product to gym-goers through credible fitness professionals.

Goals: Measurable reach and sales impact. Authentic promotion from trusted voices. Easy access to a pre-vetted network of creators.

Frustrations: Unknown influencer quality. No clear attribution between spend and sales. Managing many individual creator relationships manually.

---

### Internal Admin (Bright.Blue Operations)

An internal team member responsible for creating campaigns, assigning trainers, monitoring compliance, and generating brand reports.

Goals: Create and manage campaigns efficiently. Quickly see which trainers have accepted, posted, and been paid. Identify non-compliant trainers.

Frustrations: Manual tracking across spreadsheets. No visibility into trainer compliance status in real time.

---

## 6. Campaign Model

### 6.1 What a Campaign Is

A campaign is a time-bound, paid media arrangement between Bright.Blue and a brand. The brand pays an upfront fee and receives promotion through the trainer network. Campaigns are sold in tiers that determine the type and depth of promotion.

### 6.2 Campaign Tiers

|                     | Tier 1 — Social Reach                                        | Tier 2 — Social + Commerce                                              |
| ------------------- | ------------------------------------------------------------ | ----------------------------------------------------------------------- |
| What brand gets     | Social media posts with tracking links from trainers         | All of Tier 1 + brand product placed in trainer bundles sold to clients |
| Brand exposure      | Trainers' social audiences                                   | Social audiences + active gym clients purchasing bundles                |
| Trainer deliverable | Post on Instagram/TikTok with tracking link + FTC disclosure | Social post + add brand product to active bundle                        |
| Sales attribution   | Tracking link clicks → Shopify purchases                     | Tracking links + bundle sales attributed to campaign                    |
| Price               | Lower upfront fee                                            | Higher upfront fee                                                      |

> Note: Specific tier pricing, post minimums, trainer counts per tier, and campaign duration are deferred to the sales and business teams. This document covers product functionality only.

### 6.3 Campaign Lifecycle

Created (Admin) → Trainers Invited → Trainer Accepts/Declines

→ Onboarding Complete → Campaign Active → Deliverables Submitted

→ Compliance Verified → Payouts Triggered → Report Generated → Closed

---

## 7. Feature Requirements

### 7.1 Campaign Admin Tool (Internal)

Purpose: Allows internal staff to create, manage, and monitor campaigns.

Requirements:

- Create Campaign: Admin can create a campaign with the following fields:

- Brand name and product

- Campaign type (Tier 1 or Tier 2)

- Campaign description and messaging guidelines

- Required deliverables (number of posts, post format, hashtags, FTC language)

- For Tier 2: which product to include in bundles

- Start and end date

- Payout per trainer

- Commission rate on attributed sales

- Reach target

- Assign Trainers: Admin can search and assign qualified trainers to a campaign. Trainer qualification filters (TBD) will be defined separately.

- Campaign Dashboard: Admin can view:

- List of assigned trainers and their status (invited / accepted / declined / posted / completed / paid)

- Compliance status per trainer (post submitted, bundle updated for Tier 2)

- Aggregate performance data pulled from tracking platform (reach, engagement, attribution)

- Payout status per trainer

- Overall campaign progress against reach target

- Compliance Actions: Admin can flag a trainer as non-compliant. Flagged trainers are subject to defined penalty actions (warning, suspension, removal from platform). The penalty workflow is to be defined by legal/ops.

- Report Generation: Admin can generate an end-of-campaign performance report for delivery to the brand.

---

### 7.2 Trainer Campaign Experience (In-App)

Purpose: The trainer-facing interface for discovering, accepting, and completing campaigns.

Requirements:

- Campaign Invite Notification: Trainer receives an in-app notification when they are invited to a campaign.

- Campaign Detail View: Trainer can view:

- Brand name and product

- What they are required to do (number of posts, format, required language, deadline)

- For Tier 2: which product they must add to their bundle

- How much they will earn (flat fee + commission structure)

- Campaign start and end date

- Accept / Decline Flow: Trainer can accept or decline the campaign. Declining does not result in penalty. Accepting binds the trainer to the deliverables.

- One-Time Onboarding Gate: Before accessing campaign details post-acceptance, a first-time trainer must complete:

- Connect at least one social media account (Instagram and/or TikTok via OAuth)

- Read and digitally sign the Trainer Contractor Agreement in-app

- Read and acknowledge the FTC Disclosure Guidelines in-app

- This onboarding is completed once and persists for future campaigns

- Tracking Link Delivery: After acceptance and onboarding, the trainer receives their unique tracking link or promo code for the campaign, pulled from the third-party tracking platform via API.

- Campaign Status View: Trainer can see their active campaigns and the status of each deliverable (pending / complete).

- Earnings View: Trainer can see campaign earnings (flat fee + any attributed commissions) alongside their existing bundle commission earnings.

---

### 7.3 Trainer Compliance Enforcement

Requirements:

- Trainers who accept a campaign and do not complete deliverables by the campaign end date are marked non-compliant

- For Tier 2 campaigns, the system must detect whether the trainer has added the required product to their active bundle (via Firestore data, not manual reporting)

- Social post compliance is tracked via the third-party platform (post detected with tracking link)

- Non-compliant trainers receive an in-app warning

- Repeat non-compliance escalates to account suspension or removal from the platform

- Specific escalation thresholds are to be defined by legal and ops

---

### 7.4 Tracking & Attribution Integration

Purpose: Connect to a third-party platform (e.g., impact.com or Upfluence) to power tracking links, social performance measurement, and sales attribution.

Requirements:

- Integration via API with the selected tracking platform

- On trainer campaign acceptance: programmatically generate a unique tracking link or promo code per trainer per campaign via the platform API

- Platform records:

- Social post detection (link used in post)

- Reach and impressions per post

- Engagement (likes, comments, shares)

- Link clicks

- Shopify purchase attribution (orders placed via tracking link)

- App pulls performance data from platform API for:

- Admin campaign dashboard (real-time)

- End-of-campaign brand report generation

- Shopify integration: tracking platform must be connected to the Shopify store to attribute sales

> Platform Selection: impact.com and Upfluence are the primary candidates. Final selection must be made in Week 1 of the build cycle. Key evaluation criteria: API quality, Shopify integration depth, private network support (invite-only, not public marketplace).

---

### 7.5 Payouts

Purpose: Compensate trainers for campaign participation.

Requirements:

- Trainer campaign payout consists of two components:

- Flat fee: A fixed amount paid upon confirmation of completed deliverables

- Commission: A percentage of Shopify sales attributed to the trainer's tracking link during the campaign window

- Payouts are processed through the existing payment provider integration (Stripe or Adyen)

- Payout is triggered once:

- Campaign end date has passed

- Trainer's deliverables are marked complete (or compliance status is determined)

- Trainer can view campaign earnings broken out from bundle commissions in their earnings screen

- Specific flat fee amounts and commission rates are deferred and set per campaign at creation time

---

### 7.6 Brand Reporting

Purpose: Deliver a post-campaign performance summary to the brand.

Requirements:

- Report is generated at campaign close by the internal admin team

- Report must include:

- Number of trainers who participated

- Total combined social reach

- Total impressions and engagement (likes, comments, shares)

- Engagement rate

- Number of tracked link clicks

- Number of Shopify orders attributed to the campaign

- Total attributed revenue

- For Tier 2: number of bundles containing the brand product sold during the campaign window

- Data is sourced from the third-party tracking platform

- Report delivery method: TBD (PDF export, tracking platform dashboard access, or in-app brand portal). A manual report delivered by the sales team is acceptable for launch.

---

## 8. Non-Functional Requirements

|Requirement|Detail|
|---|---|
|Compliance|All trainer posts must include FTC-required disclosure language. The app must prompt and require trainer acknowledgment of this requirement before campaign access.|
|Data Privacy|Social account OAuth data must be handled in compliance with GDPR and CCPA. The app must not store social credentials directly.|
|Platform ToS|OAuth connections to Instagram and TikTok must comply with each platform's developer terms of service.|
|Reliability|Tracking link generation must not fail silently. If the third-party API call fails, the trainer must not be left without a link. Retry and error handling required.|
|Security|Campaign data, payout amounts, and trainer compliance records must be access-controlled. Trainers can only see their own campaigns. Brands have no direct app access at launch.|
|Auditability|All trainer acceptance events, onboarding completions, and compliance actions must be logged with timestamps for legal and dispute resolution purposes.|

---

## 9. Data Model (Firestore — Draft)

/campaigns

  campaignId (string)

  brandName (string)

  productName (string)

  tier (enum: tier1 | tier2)

  description (string)

  messagingGuidelines (string)

  requiredPostCount (int)

  requiredFTCLanguage (string)

  bundleProductId (string | null)       // Tier 2 only

  startDate (timestamp)

  endDate (timestamp)

  payoutPerTrainer (number)

  commissionRate (number)

  reachTarget (number)

  status (enum: draft | active | closed)

  createdAt (timestamp)

/trainer_campaigns

  id (string)

  trainerId (string)

  campaignId (string)

  status (enum: invited | accepted | declined | active | completed | non_compliant)

  trackingLink (string)

  trackingCode (string)

  socialAccountConnected (boolean)

  contractSigned (boolean)

  ftcAcknowledged (boolean)

  postCompliant (boolean)

  bundleCompliant (boolean | null)      // Tier 2 only

  flatFeePaid (boolean)

  commissionPaid (boolean)

  totalEarnings (number)

  acceptedAt (timestamp | null)

  completedAt (timestamp | null)

  updatedAt (timestamp)

---

## 10. Out of Scope for Launch

- Public influencer discovery marketplace (this is a private, invite-only network)

- Brand self-serve campaign creation portal

- Automated content review or approval workflow

- In-app content creation tools

- YouTube or podcast channel integration

- Automated compliance detection via social API (post detection is handled by the tracking platform)

- In-app brand reporting dashboard (manual report delivery is acceptable at launch)

---

## 11. Open Decisions

|Decision|Owner|Status|
|---|---|---|
|Tracking platform selection (impact.com vs. Upfluence)|Tech|Open — must resolve Week 1|
|Campaign tier details (post counts, trainer counts, duration, pricing)|Sales|Deferred|
|Trainer qualification criteria for campaign eligibility|Ops / Product|Deferred|
|Compliance penalty escalation thresholds|Legal / Ops|Deferred|
|Brand report delivery method|Sales / Ops|Deferred — manual at launch|
|Trainer flat fee amounts and commission rates|Business|Deferred|
|Social platforms supported at launch (Instagram only vs. Instagram + TikTok)|Product|Open|

---

## 12. Dependencies

|Dependency|Detail|
|---|---|
|Third-party tracking platform|Must be selected and onboarded in Week 1 of build. All tracking link generation and attribution depends on this.|
|Shopify integration|Must be connected to the tracking platform for sales attribution. Existing Shopify integration assumed to be working.|
|Payment provider|Trainer payouts depend on Stripe or Adyen being live and configured.|
|Legal documents|Trainer Contractor Agreement and FTC Disclosure Guidelines must be finalized before the trainer onboarding flow can go live.|
|Social OAuth|Instagram and TikTok developer app credentials must be obtained and approved before social account connection can be built.|

---

## 13. Launch Readiness Criteria

The campaign feature is considered launch-ready when:

- [ ] Admin can create a campaign and assign trainers

- [ ] Trainer receives campaign invite, views details, and can accept or decline

- [ ] One-time onboarding (social connect + legal sign) gates campaign access

- [ ] Trainer receives a working unique tracking link from the third-party platform

- [ ] Trainer compliance status is visible in the admin dashboard

- [ ] End-to-end flow is tested: accept → post → track → attribute → payout

- [ ] Pilot campaign has been run with real trainers and a real brand

- [ ] All legal documents are finalized and in-app

- [ ] Brand report has been generated from pilot campaign data
