# Ataa (عطاء) — Family Donation Management Platform & AWS Cloud Lab

<div align="center">

**A modern, trustworthy Progressive Web App (PWA) dedicated to family donation management, connecting donors directly with verified families in need, featuring an interactive AWS Cloud Architecture Lab.**

[![Live Web App](https://img.shields.io/badge/Live_Demo-GitHub_Pages-2ea44f.svg?style=for-the-badge&logo=github)](https://yzes95.github.io/Donation-Platform/)
[![React](https://img.shields.io/badge/React-19.x-61dafb.svg?style=flat&logo=react)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-8.x-646cff.svg?style=flat&logo=vite)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4.x-38b2ac.svg?style=flat&logo=tailwind-css)](https://tailwindcss.com/)
[![AWS Architecture](https://img.shields.io/badge/AWS-Architecture_Lab-FF9900.svg?style=flat&logo=amazon-aws)](https://yzes95.github.io/Donation-Platform/#/aws-lab)
[![PWA](https://img.shields.io/badge/PWA-Installable-5A0FC8.svg?style=flat&logo=pwa)](https://web.dev/progressive-web-apps/)
[![i18n](https://img.shields.io/badge/i18n-Arabic%20(Default)%20%7C%20English-0F766E.svg?style=flat)](https://react.i18next.com/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

</div>

---

## 📌 Project Status (read this first)

**Ataa is a working front-end prototype and portfolio/learning project. It is not yet a live donation service.**

| Area | Actual status |
|---|---|
| Frontend (public, family, admin portals, i18n, PWA) | ✅ Built and deployed to GitHub Pages |
| Data source | ⚠️ **Mock data by default** (`VITE_USE_MOCK` is `true` unless set to `false`). Families, donations and payments live in `frontend/src/data/*` and in browser memory. |
| Payments (InstaPay, wallets, cards, Fawry, PayPal) | ⚠️ **Simulated only.** No real gateway is integrated, and no money moves. |
| Backend ([Donation-Platform-Backend](https://github.com/yzes95/Donation-Platform-Backend)) | ⚠️ **Skeleton.** FastAPI app with `/health` and an admin test router. Models, schemas and service files exist, but the auth, families, services, donations and payments routers are still commented out (`TODO`) and `PaymentService` is an empty stub. |
| AWS architecture | 📚 The AWS Lab **illustrates** a target design (VPC, ALB, EC2, RDS, S3, CloudWatch). Do not read it as proof that this stack is currently running in production. |
| Real-world operation (legal registration, field verification, payouts) | ❌ Not set up. Required before accepting real donations. |

The "100% transparency" and "verified families" statements below describe the **design goals and the demo data**, not an audited live operation.

---

## 🌟 Overview & Purpose

**Ataa (عطاء)** is a specialized **Family Donation Management Platform** engineered for direct, dignified humanitarian relief and assistance tracking with **100% financial transparency**. The platform empowers donors to provide targeted relief directly to verified families without administrative deductions.

In addition to humanitarian relief workflows, the platform features an **AWS Cloud Architecture Lab (`/aws-lab`)** — an interactive educational environment bridging the gap between theoretical cloud concepts (such as the **AWS Certified Cloud Practitioner - CCP**) and real-world backend implementation.

### Core Humanitarian Capabilities:
1. **Direct Family Aid**: Donors browse verified family cases and specific urgent needs (medical treatment, debt relief, rent arrears, home repairs, educational support).
2. **Family Scope Filtering**: Support for registered family cases (such as the *Abo Nafee* and *Aboshwemy* families) alongside humanitarian assistance initiatives.
3. **Public & Anonymous Giving**: Donors can contribute publicly or choose complete anonymity with one click.
4. **Local & Global Payment Gateways** (simulated, no real payments): checkout flows for **InstaPay**, **Vodafone Cash / Orange / Etisalat / WE**, **Visa / MasterCard / Meeza**, **Fawry**, and **PayPal**.
5. **Electronic Tracking**: Every donation receives an official Reference ID (`ATAA-XXXX`) providing end-to-end transparency from pledge initiation to field delivery.

---

## 💡 Dual-Funding Model

To guarantee that **100% of donor family pledges reach beneficiaries without administrative deductions**, Ataa utilizes a dual-funding architecture:

- **Family Pledges (100%)**: Every dollar/pound pledged goes directly toward the verified family case or specified service provider (e.g., landlord, pharmacy, hospital, contractor).
- **Platform Operations Fund**: A completely independent, voluntary fund where donors can optionally contribute to cloud hosting, database maintenance, and operational overhead.

---

## 👨‍👩‍👧‍👦 Verified Registered Families

The platform manages verified family cases supported by strict field researcher documentation:

1. **أسرة عم إبراهيم أبو نافع (عجز كلي وسداد ديون)**
   - *Primary Needs:* Full disability relief, overdue electricity and utility arrears, urgent debt settlement, and seasonal children's clothing aid.
2. **أسرة عمار أبو شويعي (علاج وترميم مدافن وسكن)**
   - *Primary Needs:* Urgent home and shelter restoration (roof repair), vital monthly prescriptions, and chronic health treatments.

---

## ☁️ AWS Cloud Architecture Lab (`/aws-lab`)

An educational, interactive cloud laboratory built directly into the platform to illustrate how a financial transaction and case registration flow through a production-grade Amazon Web Services (AWS) infrastructure.

### Key Lab Features:
- **Interactive Architecture Diagram**: SVG topology illustrating the complete VPC network layout:
  - **Client Layer**: Browser hosted on GitHub Pages initiating HTTPS calls.
  - **Ingress & Security**: Route 53 DNS and Internet Gateway (IGW) routing into a **Public Subnet** (`10.0.1.0/24`).
  - **Load Balancing**: Application Load Balancer (ALB) terminating SSL/TLS via AWS Certificate Manager (ACM).
  - **Compute Layer**: **Private Subnet** (`10.0.2.0/24`) housing an **Amazon EC2** (t2.micro) virtual machine running a containerized **FastAPI** service in **Docker**.
  - **Database Layer**: **Private Data Subnet** (`10.0.3.0/24`) containing managed **Amazon RDS (PostgreSQL)**.
  - **Object Storage**: **Amazon S3 Bucket** storing case verification files accessed securely through an attached **EC2 IAM Role** (no hardcoded credentials).
  - **Monitoring**: Asynchronous telemetry streaming to **Amazon CloudWatch Logs**.
- **Code-to-Cloud Dynamic Inspection**: Click any node in the architecture diagram to inspect the corresponding backend source code fetched live from the [Backend GitHub Repository](https://github.com/yzes95/Donation-Platform-Backend):
  - `main.py` $\rightarrow$ CORS policy (`allow_origins`) & router inclusion.
  - `config/settings.py` $\rightarrow$ Environment settings, secret rotation, and debug flags.
  - `routes/admin.py` $\rightarrow$ Endpoint routing and authentication requirements.
  - `database/connection.py` $\rightarrow$ SQLAlchemy async session lifecycle and connection pooling.
  - `models/service.py` $\rightarrow$ Financial schema design (avoiding `Float` precision loss with `Numeric`).
- **End-to-End Service Flow Walkthrough**: A step-by-step narrative detailing what happens under the hood during the "Add Assistance Need" transaction.
- **AWS Components Glossary**: Deep-dive and supporting infrastructure guides aligned with **AWS Certified Cloud Practitioner (CCP)** exam domains.
- **Static Security Audit Engine**: Highlights vulnerabilities in code (e.g. `DEBUG=True`, unauthenticated admin routes, SQL query leakage, and secret exposure).

---

## 🚀 Key Frontend Features

### 🌍 Bilingual Support (Arabic Default & English)
- **Arabic as default language** with native, robust RTL layout.
- Instant toggle to English with full layout and text synchronization.
- Typography powered by **Cairo** (Arabic) and **Plus Jakarta Sans** / **Inter** (English).
- Locale-aware currency formatting (`١٬٥٠٠ ج.م` / `EGP 1,500`) and date localization.

### 🌓 Theme Modes & Ambient Visuals
- Full support for **Dark Mode**, **Light Mode**, and **System Theme**.
- GPU-accelerated interactive canvas background adapting dynamically to active themes.

### 📱 Progressive Web App (PWA)
- Fully installable on iOS, Android, macOS, and Windows.
- Service worker precaching and offline fallback support via Workbox.
- Mobile bottom navigation bar optimized for touch usability.

### 🛡️ Multi-Portal Access
- **Public Portal**: Case discovery, family directories, and transparent donation checkout.
- **Family Representative Portal**: Case registration, needs updates, and real-time donation monitoring.
- **Admin Governance Portal**: Field verification workflows, payment audits, and platform settings.
- **AWS Lab Portal**: Interactive cloud architecture and security analysis (credential-gated).

---

## 🛠️ Technology Stack

| Layer | Technology |
|---|---|
| **Frontend Framework** | React 19 + Vite 8 |
| **Routing** | React Router v7 |
| **Styling** | Tailwind CSS v3 + Custom Design Tokens |
| **Icons** | Lucide React |
| **Charts** | Recharts (SVG declarative charts) |
| **Localization (i18n)** | i18next + react-i18next |
| **Animations** | Framer Motion |
| **Toast Notifications** | Sonner |
| **PWA & Offline** | vite-plugin-pwa (Workbox) |
| **Cloud Architecture** | AWS (VPC, Subnets, ALB, EC2, RDS PostgreSQL, S3, IAM, CloudWatch) |
| **Backend Framework** | Python 3 + FastAPI (in [Donation-Platform-Backend](https://github.com/yzes95/Donation-Platform-Backend)), currently a skeleton, see [Project Status](#-project-status-read-this-first) |

---

## 🏗️ Project Structure

```text
Donation-Platform/
├── frontend/
│   ├── public/
│   │   ├── 404.html                # Single-Page App router fallback
│   │   ├── favicon.svg
│   │   ├── offline.html
│   │   └── icons/
│   ├── src/
│   │   ├── api/                    # API service layer and endpoints
│   │   ├── components/
│   │   │   ├── ui/                 # UI primitives (Button, Card, Input, Modal, Badge...)
│   │   │   ├── common/             # Domain components (BrandLogo, FamilyCard, InteractiveBackground...)
│   │   │   ├── layout/             # Headers, Footers, Sidebars, Bottom Navigation
│   │   │   └── aws/                # AWS Cloud Lab components:
│   │   │       ├── AwsDiagram.jsx              # Interactive SVG architecture topology
│   │   │       ├── CodePanel.jsx               # Live GitHub code fetcher & security audit
│   │   │       ├── ServiceDemoForm.jsx         # Case action simulation bar
│   │   │       ├── ServiceFlowWalkthrough.jsx  # Step-by-step transaction lifecycle narrative
│   │   │       ├── ComponentGlossary.jsx       # AWS CCP component breakdown
│   │   │       └── AwsLoginModal.jsx           # Educational access gate
│   │   ├── data/                   # Verified family and donation records
│   │   ├── i18n/                   # Arabic & English translation locales
│   │   ├── layouts/                # PublicLayout, DashboardLayout, AdminLayout
│   │   ├── pages/
│   │   │   ├── public/             # Public browsing, checkout, and AwsLabPage
│   │   │   ├── auth/               # Authentication portals
│   │   │   ├── dashboard/          # Family representative management
│   │   │   └── admin/              # Governance and verification dashboard
│   │   ├── routes/                 # Central router with code splitting
│   │   ├── store/                  # React Contexts (Theme, Auth, Donation, App)
│   │   ├── styles/                 # Tailwind design tokens and glassmorphic styles
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   ├── tailwind.config.js
│   └── vite.config.js
├── .github/
│   └── workflows/
│       └── deploy.yml              # Automated GitHub Pages CI/CD
├── .gitignore
├── LICENSE
├── package.json
└── README.md
```

---

## 🗺️ Roadmap to a real service
- [ ] Wire up the backend routers (auth, families, services, donations, payments) and switch `VITE_USE_MOCK=false`.
- [ ] Integrate a real payment gateway (InstaPay/Fawry/cards) and complete the legal/registration requirements for collecting donations in Egypt (verify with a lawyer).
- [ ] Run a small real pilot with the two documented families before any marketing.
- [ ] Deploy and document the backend (the AWS Lab diagram is the target, not the current state).

---

## 💻 Getting Started

### Prerequisites
- **Node.js**: v18.0.0 or higher
- **npm** (or yarn / pnpm)

### Installation & Launch

1. **Clone the repository**:
   ```bash
   git clone https://github.com/yzes95/Donation-Platform.git
   cd Donation-Platform
   ```

2. **Install frontend dependencies**:
   ```bash
   cd frontend
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```
   Open your browser at `http://localhost:3000` (or the Vite dev URL).

4. **Build for production**:
   ```bash
   npm run build
   npm run preview
   ```

---

## 📄 License

This project is licensed under the MIT License — see the [LICENSE](LICENSE) file for details.
