# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Three kinds of visitor, all arriving from a link Janesh sends them:

- Recruiters and hiring managers screening an AI/ML engineer: they want role fit, shipped work, stack and a CV in under a minute.
- Prospective freelance clients: they want proof he can take a product from idea to store listing, and a way to start a conversation. Small businesses wanting a website are sent to /studio instead.
- Developers worldwide looking to collaborate: they want to see what he builds, how he works, and where his code lives.

## Product Purpose

A personal portfolio for Janesh E, an AI/ML engineer who builds models and the products that put them to work, using AI throughout his own workflow. Success: a visitor understands who he is and what he has shipped from the first screen, opens a flagship product, and reaches him by email, phone, GitHub or LinkedIn.

## Positioning

AI/ML first, not a generic full-stack developer: he ships end to end with AI in the loop. Proof is two live products he designed, built and marketed himself:

- Rheticus (rheticus.app): a local-first, model-agnostic learning workbench. Desktop app (Tauri 2, Rust, React, TypeScript, SQLite), nine AI agents over a shared loop, a local MCP server, fifteen portable SKILL.md workflows, live on the Microsoft Store. Repo: `C:\Users\ekamb\Documents\PolymathOS\PolymathOS` (folder name PolymathOS; public name Rheticus).
- HustlrMate (hustlrmate.in): an accountability-partner platform. Web app (React), FastAPI + Postgres backend with WebSocket chat, native Android app (Expo / React Native), Chrome extension (Shield), admin portal, Razorpay payments. Repo: `C:\Users\ekamb\Documents\HustleMate\HustleMate` (public name HustlrMate).

## Operating Context

- Shared as a link to recruiters, clients and collaborators; read on desktop and phone.
- Vite + React + TypeScript + Tailwind. Two routes: / (the AI/ML portfolio, single page with anchor navigation) and /studio (web work for freelance clients: three live concept sites from github.com/Janesh-e/demo-websites, services, process, contact). The main page links to /studio only from Contact and the footer; the demo sites never appear on /.
- The host must rewrite unknown paths to index.html so /studio loads directly.
- CV is `public/cv.pdf`.
- Planned later: a section for workflows he uses, and blog posts.

## Capabilities and Constraints

- Contact: email, phone, GitHub, LinkedIn. No backend form; contact actions open a pre-filled email.
- He made motion graphics videos and social content for his own products; not showcased as a section yet.
- Undecided: his current role and employer (he is working now; details to come). Do not invent them.

## Brand Commitments

- Product names on the site: Rheticus and HustlrMate (public names), linked to their live sites.
- Voice: plain, direct, specific; first person.

## Evidence on Hand

- CV: `public/cv.pdf`.
- Certificates with real images: NPTEL (5), Udemy (5), IIT Bombay Spoken Tutorial (3) in `public/certificates/`. The Google, AWS, Coursera and IBM entries were template placeholders and are removed.
- Achievements: Smart India Hackathon 2024 finalist; International Rover Challenge 2025 finalist; GATE 2025 Data Science and AI qualified, AIR 5618.
- Experience: IIT Madras mentor (2023), Corizo data science trainee (2024), Exposys Data Labs data scientist intern (2024), Ad Astra Rover Team software and AI subsystem (2024-25).
- ML projects: Nirman Netra, TheraSage, AstroChat-SpaceBot, Toxin Detection App, diabetes risk model.
- Product screenshots: each product repo's `.impeccable/review/` folder, and the live sites.
- Not on hand, never to fabricate: testimonials, client logos, user counts, download numbers, stats such as "15+ projects".

## Product Principles

1. Shipped work first: the two live products lead, with real screens and real links.
2. AI/ML is the identity; product engineering is the proof.
3. Every claim is checkable: a link, a repo, a certificate image or a result.
4. Each audience finds its next step in one move: CV, a product, or a message.

## Accessibility & Inclusion

WCAG 2.2 AA. Keyboard-complete, visible focus, reduced motion respected, readable on a phone.
