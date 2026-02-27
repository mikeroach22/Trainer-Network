# Bright.Blue — Company Overview

Document Type: Knowledge Base Context

Purpose: Provides background on Bright.Blue for use as LLM context. Read this before working on any Bright.Blue product, feature, or planning document.

---

## Who We Are

Bright.Blue is a technology-driven retail media company operating at the intersection of fitness, automated retail, and brand marketing. We place a network of smart, automated retail machines in high-traffic fitness venues — primarily gyms — and use that physical presence as the foundation for a broader platform that connects brands, personal trainers, and gym clients.

We are not a traditional vending machine company. Our machines are a distribution channel and a data asset. The real product we sell is access: access to a highly targeted, health-conscious consumer audience, and the ability to measure the impact of that access in real commercial terms.

---

## What We Sell

Bright.Blue sells to brands, not to end consumers. Our revenue comes from brand partners who pay to be part of our ecosystem. The product offering includes:

### 1. Machine Placement & SKU Listings

Brands pay to have their physical products stocked and sold in Bright.Blue machines. This is a placement fee plus a revenue share on sales. Products are managed through a Shopify integration that handles inventory, ordering, and fulfillment data.

### 2. Digital Advertising in Machines

Brands pay for digital advertising space on the machine screens — targeted placements in front of gym members at the point of purchase.

### 3. Trainer Media Network Campaigns (New — In Development)

Brands pay an upfront campaign fee to have their product promoted by Bright.Blue's network of personal trainers. Trainers act as micro-influencers, posting on social media with tracked links and/or including brand products in the client bundles they sell. This is a scalable, performance-measurable media product with direct sales attribution through our Shopify integration.

---

## Our Customers

### Primary Customer: Brands

Health, fitness, and lifestyle brands (e.g., C4 Energy, Myprotein) are our primary revenue source. They pay us for:

- Physical product placement in machines

- Digital advertising on machine screens

- Trainer Media Network campaign access

Brands care about: measurable reach, credible promotion, and direct sales attribution. They want to know their spend is generating real commercial outcomes.

### Secondary Participant: Venues (Gyms)

Gyms host our machines and benefit from having a curated, revenue-generating retail experience for their members. Gyms receive a percentage attribution on bundle sales generated in their location. They are not direct revenue customers — they are distribution partners.

### Platform Participant: Personal Trainers

Personal trainers are the operators of the Trainer App. They are not paying customers — they are participants in the Bright.Blue ecosystem who generate value for brands and earn income in return. Trainers:

- Create and sell client bundles (brand products + their own training services)

- Participate in brand campaigns as micro-influencers

- Earn commissions on product sales and campaign fees

### End Consumer: Gym Clients

Gym clients are the end purchasers of trainer bundles. They are not Bright.Blue customers directly, but they are the audience that makes the whole ecosystem valuable to brands.

---

## Business Model & Revenue

Bright.Blue's model is B2B at its core. Brands pay us, not consumers.

### Revenue Streams

|Stream|Model|
|---|---|
|Machine placement fees|Upfront fee paid by brand per machine per term|
|SKU listing fees|Fee per product listed in the machine network|
|Digital advertising|Paid placements on machine screens|
|Trainer Media Network campaigns|Upfront campaign fee paid by brand|

### Bundle Revenue Split (Trainer App)

When a trainer sells a client bundle, the revenue distributes as follows:

|Stakeholder|Share|Role|
|---|---|---|
|Brands (COGS)|~55%|Wholesale cost of products in the bundle|
|Bright.Blue|~20%|Platform fee + fulfillment|
|Trainer|~15%|Commission for selling and delivering the bundle|
|Gym|~5%|Location attribution|

Example: A $45 bundle sold with a 10% discount code (client pays $40.50) — trainer earns ~$6.08, Bright.Blue earns ~$8.10.

---

## Our Products

### 1. The Machine Network

A network of smart automated retail machines placed in gyms. Machines stock brand products, display digital advertising, and generate sales data. This is the foundation of the business and the reason brands trust us — we have a physical, measurable presence in their target market.

### 2. The Trainer App (In Active Development)

A mobile application for personal trainers. Core features:

- Account creation and profile management

- Bundle creation: Trainers assemble custom bundles of brand products (sourced from Bright.Blue's Shopify store) combined with their own services (training sessions, plans, coaching)

- Client management: Trainers manage their client roster and subscriptions through the app

- Payments: Trainers receive commissions on bundle sales through an integrated payment system

- Trainer Media Network: Trainers receive and accept brand campaign invitations, connect their social media accounts, and are paid to promote brand products to their audience

### 3. Trainer Media Network (New Feature — In Development)

A managed influencer campaign product sold to brands. Bright.Blue aggregates the social reach of its trainer network and sells it as a measurable media product. Brands pay for campaigns that result in coordinated trainer posts, tracked engagement, and attributed Shopify sales. See the Trainer Media Network PRD for full details.

---

## Technology Stack

Bright.Blue's platform is built on a modern, cloud-native stack:

|Layer|Technology|
|---|---|
|Mobile App|React Native|
|Web App|Next.js 14 (App Router), React 18, TypeScript|
|UI|Material-UI (MUI), Tailwind CSS|
|Backend|Firebase Cloud Functions (serverless)|
|Database|Cloud Firestore (primary), Cloud SQL|
|File Storage|Google Cloud Storage|
|Auth|Firebase Authentication, RBAC|
|Analytics|Firebase Analytics, BigQuery, Google Data Studio|
|AI/ML|Google Cloud AI Platform, Vision API, Natural Language API|
|E-commerce|Shopify (product catalog, orders, inventory)|
|Payments|Stripe or Adyen (in evaluation)|
|Campaign Tracking|Third-party platform TBD (impact.com / Upfluence)|
|State Management|Redux Toolkit, React Query, Zustand|

---

## How the Ecosystem Fits Together

Brand Partner

    │

    ├── Pays Bright.Blue for:

    │     ├── Machine placement / SKU listing

    │     ├── Digital advertising on screens

    │     └── Trainer Media Network campaigns

    │

Bright.Blue

    │

    ├── Operates machine network in gyms

    ├── Manages trainer app platform

    └── Distributes campaign access to trainers

           │

    Personal Trainer

           │

           ├── Sells bundles to gym clients → earns commission

           └── Posts campaign content on social media → earns campaign fee

                  │

           Gym Client / Social Audience

                  │

                  └── Purchases products → attributed back to brand campaign

---

## Market Position

Bright.Blue sits at the intersection of three markets:

1. Automated Retail / Smart Vending — physical distribution in fitness venues

2. Retail Media — brands paying for targeted, measurable promotion at point of purchase

3. Influencer Marketing / Creator Commerce — brands paying for authentic promotion through trusted voices (trainers) to engaged audiences

The combination of physical presence (machines), digital promotion (trainer social campaigns), and direct commerce (bundle sales with Shopify attribution) gives Bright.Blue a unique ability to show brands full-funnel impact: from awareness to purchase.

---

## Key Concepts & Terminology

|Term|Definition|
|---|---|
|Machine|A Bright.Blue automated retail unit placed in a gym|
|Bundle|A trainer-curated package of brand products + training services sold to a client as a subscription or one-time purchase|
|Campaign|A paid brand promotion executed by the trainer network, including social media posts and/or bundle product placement|
|Tracking Link|A unique URL or promo code generated per trainer per campaign, used to attribute social posts and Shopify purchases back to the campaign|
|Trainer Media Network|The aggregated social reach of all trainers on the platform, packaged as a sellable media product|
|SKU|A specific brand product listed in a Bright.Blue machine|
|Attribution|The process of connecting a sale or engagement back to a specific trainer, campaign, or channel|
|Creator Code|A discount code assigned to a specific trainer that clients use when purchasing, allowing sales to be attributed to that trainer|
|RBAC|Role-Based Access Control — the system that determines what each user type (trainer, coordinator, manager, admin) can see and do in the platform|

---

## Compliance & Legal Context

- FTC Disclosure: All trainer social posts for brand campaigns must include required disclosure language (e.g., #ad, #sponsored). This is a legal requirement enforced in-product.

- Data Privacy: The platform handles personal data subject to GDPR and CCPA. All data processing must comply with applicable regulations.

- Trainer Classification: Trainers are independent contractors, not employees. This is reflected in their contractor agreements and compensation structure.

- PCI DSS: Payment processing must comply with PCI DSS standards.
