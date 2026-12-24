# Rentzy

A tamper-proof digital handover, deposit settlement, and AI damage-inspection platform for local bike and car rental shops.

## Project Overview
- **Internship Track:** TBI-GEU Winter Internship 2026 — AI-Assisted Full Stack Web Development
- **Project Area:** Small-Business Operations
- **Target Users:** Independent two-wheeler and self-drive car rental shop owners (5–50 vehicles) and their daily renting customers

## Tech Stack
- **Frontend:** Next.js (App Router), Tailwind CSS
- **Backend:** Node.js, Express.js, Zod
- **Database & Storage:** Supabase (PostgreSQL), Prisma ORM
- **Authentication:** bcrypt + JWT (role-based owner/staff auth & token-verified customer inspection links)
- **AI Integration:** Google Gemini Vision API (before/after pickup-vs-return damage detection & fair repair estimation)
- **Deployment:** Vercel (Frontend) + Render (Backend)

## Repository Structure
- `/frontend` — Next.js + Tailwind CSS client application (Week 2 onwards)
- `/backend` — Express.js REST API, Prisma schema & Gemini AI service (Week 4 onwards)

## Setup — coming soon
Local setup instructions, environment variable templates (`.env.example`), and run commands will be added as development progresses in Week 2 and Week 4.
