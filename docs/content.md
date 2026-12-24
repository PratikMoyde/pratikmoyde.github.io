# PROFILE
name: Pratik Moyde | title: Senior React Native Developer | location: Indore, Madhya Pradesh, India
tagline: I build production iOS & Android apps — BLE, real-time, offline-first.
subline: I build scalable, high-performance mobile and web applications that solve real-world problems.
phone/whatsapp: +91 7400551925 (wa.me/917400551925)
email: pratikmoyde1925@gmail.com
linkedin: https://linkedin.com/in/pratikmoyde-194439210
github: https://github.com/pratikmoyde
medium: https://medium.com/@pratikmoyde1925
open_to: Full-time and freelance
summary: 5+ years building, optimizing and shipping cross-platform apps for Android and iOS. React Native CLI, TypeScript, New Architecture, native Android/iOS integrations, BLE, real-time communication, offline-first. Manages client projects, implementation and production releases on both stores.
stats: 5+ years experience | 9+ projects delivered | 5+ built end-to-end | iOS + Android
proof: 80%+ test coverage | sub-200ms live UI updates over Socket.IO | secure token storage + certificate pinning
nda_note: Client work is under NDA. Project names and screenshots are withheld; detailed walkthroughs are available on request.

# SKILLS
Mobile: React Native CLI, JavaScript ES6+, TypeScript, React Navigation, React.js (working)
Architecture: New Architecture, Hermes, JSI, TurboModules, Reanimated, Worklets, FlashList, profiling
State: Redux, Redux Toolkit, Context API
API/Backend: REST, GraphQL, Apollo Client, Axios, Zod, Firebase Auth/Firestore/FCM, Socket.IO, WebSockets
Storage/Offline: SQLite, MMKV, Realm, offline-first
Native/Device: Kotlin, Java, Swift, Native Modules, BLE, background services, geolocation
Quality: Jest, RN Testing Library, TDD, ESLint, Prettier, Sentry, Flipper
Release: Play Console, App Store Connect, TestFlight, APK/AAB, signing, OTA updates, Git/GitHub/GitLab, Android Studio, Xcode

# EXPERIENCE
Freelance Senior RN Developer | Feb 2026–Present | Independent
- 3–4 client apps; requirements to release; reusable components, navigation, state
- Native Android/iOS capabilities incl. BLE and background functionality
- Offline-first with SQLite, MMKV, Realm
- Owned builds, signing, TestFlight, store submissions, production releases
React Native Developer | OneClick IT Consultancy Pvt. Ltd., Indore | Aug 2023–Feb 2026
- Cross-platform apps with RN CLI; Stack/Tab/Drawer navigation
- REST + GraphQL (Axios, Apollo, Zod); Redux Toolkit + Context
- Native Kotlin/Java/Swift incl. BLE peripheral communication
- Real-time via Socket.IO/WebSockets
- Memory, re-render and list-performance optimization via profiling
- Jest + RNTL tests, 80%+ coverage
- Secure token storage, certificate pinning, code reviews, Agile, releases
Junior RN Developer | Cubexo | Jul 2021–Aug 2023
- RN + JavaScript features; 2+ client projects incl. scoring and booking apps
- API integration, navigation, state management; debugging with team

# EDUCATION
MCA 2019–2021, BCA 2016–2019 — Devi Ahilya Vishwavidyalaya, MP
# CERTS
Meta React Native Developer (Coursera); JavaScript Algorithms and Data Structures (freeCodeCamp)

# GENAI
status: learning
headline: Extending mobile engineering into GenAI
exploring: Python, Hugging Face, LangChain, RAG, LangGraph
note: Interested in AI features inside React Native apps (assistants, retrieval, summarisation).
projects: none yet (add entries with status building|shipped)

# PROJECTS
fields: slug, title, theme, tier(featured|more), status, role, overview, features[group: items], engineering[], services[], deployment[], stack[]
NO client names, NO screenshots, NO links. [TODO] = hide in UI. [CONFIRM] = verify, then delete the tag.

## community-platform | Community & Social Platform | theme: community | tier: featured | status: shipped to TestFlight + Play internal testing [CONFIRM production]
role: Senior React Native developer [CONFIRM]
overview: Cross-platform iOS/Android community app: social feed, groups, friends, real-time chat and push notifications, backed by a REST API.
features:
- Auth: email/username login, JWT access + rotating refresh tokens, OTP password reset, remember-me sessions
- Feed: paginated posts, multi-media posts with in-app video trim and image crop, moderation-ready approval flow, likes, bookmarks, nested comments, mentions, report, edit, delete
- Profiles: scroll-linked collapsing header with sticky tabs, per-field privacy visibility, avatar/cover upload
- Friends: send/cancel/accept/reject requests, remove friend, live relationship state
- Groups: public/private groups, join/leave, group feed, forum, shared files with per-file download progress, members, events, media
- Chat: real-time 1:1 messaging with text, images, GIFs, voice notes; on-device media caching [CONFIRM shipped]
- Notifications: push + in-app list, unread badge, swipe actions, deep linking by notification type
- Settings: change password/username (debounced availability check), notification preferences, EN/FR localisation [CONFIRM], light/dark theme [CONFIRM]
engineering:
- Redux Toolkit + RTK Query with centralized token refresh, request logging and error mapping
- redux-persist + MMKV; react-hook-form + Zod; strict service-layer separation
- Reusable loading/empty/error system (shimmer skeletons); debounce and request-lock for repeatable actions
- Reanimated + worklets for scroll-linked and gesture animations without per-frame React state updates
- Memory-safe media handling; diagnosed Android crashes on high-bitrate camera video [CONFIRM outcome]
services: Object storage with presigned uploads; Firebase Cloud Messaging; Notifee; Firebase Crashlytics; Socket.IO; REST API; Google Play In-App Updates [CONFIRM]
deployment: TestFlight and Google Play internal testing; signed AAB/IPA builds; debug vs release separation; in-app update prompts [CONFIRM]
stack: React Native, TypeScript, React Navigation, Redux Toolkit, RTK Query, MMKV, Reanimated, Socket.IO, Firebase

## safety-platform | Personal Safety & SOS Platform | theme: safety | tier: featured | status: [TODO]
overview: Personal-safety app paired with a custom Bluetooth wearable for SOS alerts and live safety features.
features: SOS / emergency alert activation from the wearable; live location tracking; geofencing; safety timer; BLE pairing
engineering: background services keep safety features working when the app is closed; native Android/iOS BLE integration
services: [TODO] deployment: [TODO]
stack: React Native, BLE, Native Android/iOS, Geolocation, Background Services

## iot-companion | IoT Device Companion App | theme: iot | tier: featured | status: [TODO]
overview: Cross-platform app that communicates with BLE hardware through custom native modules for device monitoring and configuration.
features: device scan/connect; live monitoring; device configuration; live data streaming
engineering: custom Kotlin + Swift native BLE modules; sub-200ms UI update latency over Socket.IO
services: [TODO] deployment: [TODO]
stack: React Native, Kotlin, Swift, BLE, Native Modules, Socket.IO

## merchant-sales | Merchant Sales Operations App | theme: merchant | tier: featured | status: [TODO]
overview: Merchant-facing app for catalog browsing, merchant onboarding and day-to-day sales inquiries.
features: catalog browsing; merchant onboarding; sales inquiry workflow
engineering: centralized Redux Toolkit state; Zod-validated API layer
services: [TODO] deployment: iOS/Android build preparation and store distribution
stack: React Native CLI, TypeScript, Redux Toolkit, React Navigation, Axios, Zod

## professional-network | Professional Community Network App | theme: network | tier: featured | status: [TODO]
overview: Mobile community platform where members connect, communicate and share business opportunities.
features: social feed; connections; messaging; community interaction
engineering/services/deployment: [TODO]
stack: React Native, REST APIs, real-time communication

## scoring-app | Scoring Application | theme: scoring | tier: more | status: [TODO]
overview: Mobile scoring application delivered at a previous employer [CONFIRM what is scored]
stack: React Native, JavaScript, REST APIs

## booking-app | Booking Application | theme: booking | tier: more | status: [TODO]
overview: Mobile booking application: browse availability and manage bookings [CONFIRM]
stack: React Native, JavaScript, REST APIs

## wellness-commerce | Health & Wellness E-commerce App | theme: commerce | tier: more | status: in-progress
overview: E-commerce app with ERP-backed catalog and orders, online payments, shipping integration and scheduled reminder notifications.
stack: React Native, payment gateway, shipping integration, local notifications

## barcode-registration | Barcode Registration & Scanning App | theme: scan | tier: more | status: in-progress [CONFIRM]
overview: Admin-only registration, barcode generation with a validity period, and scan-to-log of entries into a spreadsheet.
stack: React Native, barcode generation/scanning
