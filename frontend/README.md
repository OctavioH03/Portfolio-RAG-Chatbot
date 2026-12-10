

# 💼 Octavio Hernandez | Portfolio

Personal portfolio site showcasing my projects, background, and a way to get in touch.

![Live Site](https://img.shields.io/badge/Live%20Site-octavio--hernandez.vercel.app-000000?style=for-the-badge&logo=vercel&logoColor=white)

![React](https://img.shields.io/badge/React-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-000000?style=flat-square&logo=vercel&logoColor=white)



---

## 👀 Overview

This is the frontend for my portfolio. It covers my projects, experience, and a contact form, plus a chatbot widget that talks to a separate [RAG backend](../backend).

## 🛠️ Tech Stack

| Category | Technology |
|---|---|
| **Frontend** | React, Vite, TypeScript, Tailwind CSS |
| **Contact API** | Vercel serverless function |
| **Email** | Resend |
| **Rate Limiting** | Upstash Redis |
| **Hosting** | Vercel |

## ✨ Features

- 📄 **Project pages** built from markdown files with frontmatter
- 📬 **Contact form** backed by a serverless route
- 🚦 **Rate limiting** on the contact API to keep spam down
- 🤖 **Chat widget** that talks to the backend through a small fetch client
- 📱 **Responsive layout** styled with Tailwind

## 🚀 Getting Started

### 📋 Prerequisites

- Node.js
- A [Resend](https://resend.com) account and API key
- An [Upstash](https://upstash.com) Redis database

### 📦 Install

```bash
git clone https://github.com/OctavioH03/My-Portfolio
cd My-Portfolio/frontend
npm install
```

### 🔐 Environment Variables

Create a `.env` file in the project root:

```bash
RESEND_API_KEY=
CONTACT_TO_EMAIL=
CONTACT_FROM_EMAIL=
UPSTASH_REDIS_REST_URL=
UPSTASH_REDIS_REST_TOKEN=
```

> [!WARNING]
> Never commit `.env`. Add the same variables in your hosting provider's dashboard for production.

### ▶️ Run Locally

```bash
npm run dev
```

> [!NOTE]  
> If the serverless route only runs through host's CLI (in this case: `vercel dev`), use that instead so `/api/contact` works locally.

### 🏗️ Build

```bash
npm run build
npm run preview
```

## 📬 Contact Form

The form posts to a serverless route at `/api/contact`.

1. 🚦 The request is checked against an Upstash rate limit (5 per hour, keyed by IP).
2. ✅ The payload is validated.
3. 📧 If everything passes, the message is sent through Resend to my inbox.
4. ⛔ Requests over the limit get a `429` response.

## 📁 Project Structure

```text
.
├── api/                         Serverless functions (contact)
└── src/
    ├── main.tsx                 Entry point
    ├── app/                     App layer, initialization only
    │   ├── App.tsx              Root component (providers + home page)
    │   ├── providers.tsx        Global context providers
    │   └── styles/
    │       └── index.css        Global reset + CSS design tokens
    ├── pages/
    │   └── home/
    │       └── HomePage.tsx     Assembles all section widgets
    ├── widgets/                 Independent, self-contained page sections
    │   ├── nav/                 Fixed nav bar with scroll behavior
    │   ├── hero/                Name, title, CTA, background animation
    │   ├── projects/            Project cards (AiRise, GitHub Insights, OS...)
    │   ├── experience/          Work and teaching experience
    │   ├── contact/             Email, GitHub, LinkedIn links
    │   └── chat/                Chatbot widget, talks to the backend
    │       ├── components/
    │       ├── hooks/
    │       ├── Chat.tsx
    │       └── types.ts
    └── shared/                  No business logic, reusable everywhere
        ├── ui/                  Small UI components used across features
        └── api/chatClient.ts    Base fetch wrapper
```

Every widget follows the same internal layout as `chat/` (`components/`, `hooks/`, main component, `types.ts`).

## ☁️ Deployment

Deployed on Vercel. Pushes to `main` trigger a new deploy. Environment variables are set in the project settings.

## 🧊 3D Version (Work in Progress)

There is also a 3D version of the portfolio that lives in `[branch / folder]`. It is still very much a work in progress and is not deployed. Expect it to be rough and incomplete.

## 👨‍💻 Author

**Octavio Hernandez**

[🌐 Portfolio](https://octavio-hernandez.vercel.app) · [💻 GitHub](https://github.com/OctavioH03)