---
title: "Nexo-Vexo Typing Master"
tagline: "Exam-style typing practice for PPSC, FPSC, NTS, and similar tests."
description: "Typing portal with a tested scoring engine, free practice, and exam simulation."
category: Full-Stack
stack:
  - TypeScript
  - Next.js
  - Turborepo
  - Vitest
featured: false
order: 10
repo: "https://github.com/ameeralimahar/Nexo-Vexo-Typing-Master"
schemaType: SoftwareSourceCode
---
## Problem

Candidates preparing for Pakistani testing-service typing exams need practice that scores like the exam, not only a casual words-per-minute toy.

## What I did

I built Nexo-Vexo Typing Master as a TypeScript monorepo: a Next.js web app, a framework-agnostic typing engine, and a small UI package. The engine computes gross and net WPM, accuracy, corrected and uncorrected errors, consistency, and a per-second WPM series. It validates exam profiles and ships PPSC, FPSC, and NTS presets marked approximate. Results currently persist in the browser.

The web app includes a 30-second try widget, free practice, and a full-screen exam simulation that can block paste, copy, and right-click per profile. The result sheet shows WPM over time, accuracy, error breakdown, and the passage marked where mistakes happened. Phase 1 is English only.

## Stack

TypeScript, Next.js, npm workspaces, Turborepo, Vitest.

## Outcome

The public repository contains the MVP: landing page, practice, exam simulation, and engine tests. There is no separate hosted demo URL on the repository.
