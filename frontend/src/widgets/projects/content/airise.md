---
id: airise
section: project
title: AiRise
status: archived
featured: true
last_reviewed: 2026-11-18
date_start: 2025-01
date_end: 2025-12
role: Co-lead, .NET APIs, Gemini integration, and mobile data layer
summary: Cross-platform AI fitness app released on the App Store. I built the C#/.NET API layer, the Gemini-powered coach, and the Kotlin data layer connecting the app to it.
# Ordered by importance. Cards show the first 5.
stack:
  - Kotlin Multiplatform
  - C#
  - .NET 9
  - MongoDB
  - Gemini
  - Firebase
  - Supabase
  - Azure
skills:
  - Kotlin
  - C#
  - RESTful APIs
  - Layered backend architecture
  - Frontend ViewModels
  - Ktor (Kotlin HTTP Client)
  - Gemini
  - MongoDB
  - aggregation pipelines
  - Firebase Authentication
  - Supabase BLOB storage
tags:
  - project
  - AI
  - Backend
  - Full-stack
links:
  - label: GitHub
    url: https://github.com/JSDWRLD/AiRise
    kind: github
cover: /projects/airise/cover.jpg
# media:
#   - type: image
#     src: /projects/airise/architecture.svg
#     alt: AiRise architecture diagram
#     role: architecture
#   - type: image
#     src: /projects/airise/home.png
#     alt: AiRise home screen with AI Coach summary
source_path: projects/airise.md
---
# AiRise

<h2>Overview</h2>
<p>
  AiRise is a cross-platform AI fitness and wellness app built with Kotlin Multiplatform. It was released on the App Store and used by real users for about a month, as a temporary deployment while the client evaluated funding for third-party services like Gemini. The app gives personalized workout programming, nutrition guidance, and health tracking, with Apple Health and Google Health Connect integration. An AI Coach powered by Google Gemini handles natural language coaching, goal setting, and recommendations that adapt to a user's activity trends. Challenges, streaks, leaderboards, and social features keep people accountable.
</p>

<details>
  <summary>Problem</summary>
  <p>
    Personal trainers are expensive, and most beginners don't know where to start. Generic fitness apps give static plans that don't adapt to progress or preferences. Our client wanted to enter the fitness app market with AI coaching as an affordable alternative: personalized guidance, adaptive recommendations, and accountability at a fraction of the cost of a human trainer. 
  </p>
</details>

<details>
  <summary>My role</summary>
  <p>
    I was co-lead on an 8-person Agile team. I created and distributed 100+ Jira tickets, unblocked teammates, and filled integration gaps between features. My main focus was building and owning RESTful endpoints end to end with full test coverage, then wiring them into the frontend through the Ktor HTTP client, repository files, and ViewModels, so I owned each feature from endpoint to screen. I also owned the Gemini integration: picking a KMP-compatible SDK wrapper, pulling live database context through Ktor, and cutting token usage for production.
  </p>
</details>

<details>
  <summary>What I built</summary>
  <details>
    <summary>Backend (C#/.NET 9)</summary>
    <p>
      <strong>Admin authorization.</strong> Custom ASP.NET Core authorization handler that protects admin routes with a fresh-token plus boolean admin-field approach.
    </p>
    <p>
      <strong>Challenge management.</strong> Endpoints for creating, modifying, and deleting fitness challenges through protected admin routes.
    </p>
    <p>
      <strong>Health data sync.</strong> Endpoints that ingest updates from wearables and health platforms and serve that data back to app features and to the Gemini coach as live context.
    </p>
    <p>
      <strong>Social follow system.</strong> Follow and unfollow endpoints using a unidirectional model with no pending-request stage. It stays simple and supports the leaderboard and community features built on top.
    </p>
    <p>
      <strong>Workout personalization.</strong> Endpoints that generate custom rep, set, and duration targets from each user's goals. Goal-type mapping gives higher volume for weight loss and maintenance, and lower reps with heavier loading for muscle gain. It also handles the difference between traditional set/rep work and timed movements.
    </p>
    <p>
      <strong>Testing.</strong> Unit and integration tests for every backend feature I built, plus partial coverage where my work overlapped with teammates. I tested the service layer and controller separately with xUnit, then ran integration tests against an in-memory MongoDB instance with Mongo2Go to check real query behavior without a live connection.
    </p>
  </details>
  <details>
    <summary>Frontend (Kotlin Multiplatform)</summary>
    <p>
      <strong>Data layer.</strong> Integrated every backend endpoint I owned into the app myself: Ktor HTTP calls, repository files, and ViewModel wiring. That kept each feature self-contained, avoided handing unfamiliar API contracts to frontend-only teammates, and kept error handling and state management consistent.
    </p>
    <p>
      <strong>Auth screens.</strong> Welcome, signup, and login screens in Compose Multiplatform (shared <code>commonMain</code> module for Android and iOS), with screen state and navigation in Kotlin ViewModels and API calls through Ktor.
    </p>
    <p>
      <strong>Key management.</strong> Set up BuildKonfig so API keys live in <code>local.properties</code> and stay out of source control, giving the whole team one consistent pattern.
    </p>
    <p>
      <strong>Gemini AI Coach.</strong> Wrapped Google's generative AI SDK for KMP, gathered live database context through Ktor calls, and fed it to the SDK to generate personalized fitness summaries.
    </p>
    <p> 
      <strong>Google Sign-In.</strong> Finished the feature when it was at risk of missing a sprint deadline. Android groundwork was mostly done, so I built the iOS side with Kotlin's expect/actual pattern and fixed the OAuth integration and key issues blocking both platforms.
    </p>
  </details>
</details>

<details>
  <summary>Scope</summary>
  <p>
    Azure deployment was handled by a teammate, and I didn't write frontend tests. Apple Sign-In was added by the other co-lead after App Store review required it.
  </p>
</details>

<details>
  <summary>Technical Decisions</summary>
  <p>
    <strong>Kotlin Multiplatform over React Native or separate native apps.</strong> The team could work mostly in one language and still make platform-specific adjustments where needed.
  </p>
  <p>
    <strong>C#/.NET 9 for the API.</strong> It hosts smoothly on Azure and was familiar to several teammates, so nobody had to learn a new backend language mid-project.
  </p>
  <p>
    <strong>MongoDB.</strong> Most of the data (workouts, health logs, profiles, challenges) is document-shaped with no complex joins. We considered a relational database for the social features but decided the extra complexity wasn't worth it. Schema flexibility let us change data structures mid-sprint without costly migrations. The tradeoff was eventual consistency on some reads, which is fine for a fitness app where millisecond accuracy on leaderboards or streaks doesn't matter.
  </p>
  <p>
    <strong>Admin authorization: fresh token plus a database flag.</strong> I considered Firebase custom claims and separate admin accounts. Claims can only be set through the Admin SDK, so every admin change would have needed a developer, and a second login added friction for the client. Instead, the API requires a freshly issued token and then checks a boolean admin field on the user in MongoDB. The client can change who's an admin without touching Firebase, and the freshness check stops an old token from working on admin routes. I confirmed the approach with the client before building.
  </p>
  <p>
    <strong>Mongo2Go for integration tests.</strong> An in-memory MongoDB instance made tests faster and self-contained compared to mocking the whole data layer.
  </p>
</details>

<details>
  <summary>Challenges</summary>
  <h3>Gemini token efficiency</h3>
  <p>
    The first Gemini integration regenerated the AI Coach summary every time a user returned to the home screen, which would have burned tokens at scale. I scoped generation to once on app launch, then once per hour if the app stays open. Token usage dropped and the experience didn't.
  </p>
  <h3>App store submission</h3>
  <p>
    Getting on the App Store took three submission rounds. Reviews surfaced issues one at a time, so every fix meant resubmitting and waiting, which squeezed the timeline. The rejections covered missing Google or email sign-in options, no account deletion feature, and a missing privacy manifest. The hard part was managing those cycles against real deadlines.
  </p>
</details>

<details>
  <summary>Results</summary>
  <ul>
    <li>     
      <strong>100%</strong> unit and integration test coverage of every backend feature I built.
    </li>
    <li>
      Created and distributed <strong>100+</strong> Jira tickets across the team.
    </li>
    <li>
      Released on the Apple App Store to real users, live for about a month as a temporary deployment.
    </li>
    <li>
      Delivered a full client handoff with maintenance, user, and testing documentation.
    </li>
  </ul>
</details>

