---
title: "PagiTools"
tagline: "Static Astro PDF and image tools on GitHub Pages, with a conversion API on an Oracle Cloud VM."
description: "Free PDF and image toolkit: browser tools on GitHub Pages, Office conversions in Docker behind Caddy."
category: DevOps
stack:
  - Astro
  - GitHub Actions
  - GitHub Pages
  - Docker
  - Caddy
  - Oracle Cloud
featured: true
order: 3
demo: "https://pagitools.com/"
repo: "https://github.com/ameeralimahar/Bindery"
cover: "/images/pagitools.webp"
coverAlt: "PagiTools share image"
schemaType: SoftwareSourceCode
---
## Problem

People need everyday PDF and image jobs — merge, split, compress, OCR, redact, convert — without an account. Some conversions, such as PDF to Word and Office to PDF, cannot run entirely in the browser.

## What I did

I built PagiTools as a static Astro site and deployed it to GitHub Pages with GitHub Actions. Browser tools run on the visitor's device. PDF to Word and Office to PDF call a conversion API that runs in Docker behind Caddy on an Oracle Cloud VM. The live site is [pagitools.com](https://pagitools.com/); the source is [ameeralimahar/Bindery](https://github.com/ameeralimahar/Bindery).

The published workflow waits for tests, builds the Astro site, and publishes the static output. Canonical URLs, sitemap, robots.txt, and llms.txt are generated with the site.

## Stack

Astro, GitHub Actions, GitHub Pages, Docker, Docker Compose, Caddy, Oracle Cloud.

## Outcome

The public site is live at pagitools.com. Browser tools stay on-device; the conversion API handles the Office formats and deletes temporary files after each job.
