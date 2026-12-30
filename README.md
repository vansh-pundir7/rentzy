# Rentzy

A tamper-proof digital vehicle handover, security deposit settlement, and AI damage-inspection platform for local two-wheeler and car rental shops.

---

## Problem Statement
Independent bike, scooty, and self-drive car rental shops (5–50 vehicles) in tourist and student hubs lose revenue due to:
- **Return Damage & Deposit Disputes:** Customers claim scratches/dents were pre-existing because pickup photos are scattered in WhatsApp chats.
- **Paper-Diary Accounting:** Manual tracking of extra hours, kilometers, fuel levels, and deductions.
- **Missed Fleet Maintenance:** Delayed servicing, expired PUC/insurance, and unlinked post-trip traffic challans.

## Solution & Core Features
1. **Multi-Shop Marketplace & Live Availability:** Local rental shops register their store and update vehicles and pricing live for customers to browse.
2. **Tamper-Proof Digital Handover Slip:** Captures 4-side vehicle photos, odometer reading, fuel level, and SHA-256 timestamped proof via a shareable customer link.
3. **Return & Deposit Settlement Ledger:** Computes late hours, extra kilometers, and itemized deductions for instant, transparent deposit settlement.
4. **Role-Based Access Control:** Authenticated shop owner dashboards paired with customer booking and inspection views.
5. **Fleet Health & Challan Radar:** Tracks per-vehicle servicing intervals, PUC, insurance expiry alerts, and traffic challan records.

## AI Feature (Gemini Vision)
Uses the **Google Gemini Multimodal Vision API** to compare pickup and return photos of the same vehicle panel, separate new scratches/broken parts from pre-existing marks, and estimate fair local workshop repair costs.

---

## Tech Stack
- **Frontend:** React (Vite), Tailwind CSS, React Router
- **Backend:** Node.js, Express.js, Zod validation
- **Database & Storage:** Supabase (PostgreSQL + Storage Bucket), Prisma ORM
- **Authentication:** bcrypt + JWT (plus token-verified public customer links)
- **AI Engine:** Google Gemini Vision API
- **Deployment:** Vercel (Frontend) + Render (Backend)

---

## Repository Structure
- `/frontend` — React (Vite) + Tailwind CSS application (UI, routing, handover & settlement screens)
- `/backend` — Express.js REST API, Prisma ORM schema, auth & Gemini Vision integration

---

## 10-Week Development Roadmap
- **Week 1:** Environment setup, 200-word Project Brief & GitHub repository initialization
- **Week 2:** Figma wireframes & React (Vite) + Tailwind CSS frontend skeleton
- **Week 3:** Reusable UI component library, responsive design & Dark/Light mode
- **Week 4:** Express REST API (6+ endpoints) & Postman/Thunder Client collection
- **Week 5:** Supabase PostgreSQL + Prisma database migration & schema diagram
- **Week 6:** Role-based authentication (`bcrypt` + JWT + Zod) & protected routes
- **Week 7:** Live Google Gemini Vision AI damage comparison & `PROMPTS.md`
- **Week 8:** End-to-end integration, error boundaries & testing report
- **Week 9:** Live production deployment (Vercel + Render) & real rental-shop peer testing
- **Week 10:** Final documentation, 5-minute demo video & capstone portfolio submission

---

## Setup — coming soon
Local environment setup instructions, `.env.example` templates, and start scripts will be added as frontend and backend modules are scaffolded.
