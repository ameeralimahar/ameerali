---
title: "STS Admin Portal"
tagline: "Central administration for candidates, staff, applications, and reporting."
description: "Production Angular and Node.js administration platform used daily by STS staff."
category: Full-Stack
stack:
  - Angular
  - Node.js
  - Express
  - SQL Server
  - AWS RDS
featured: true
order: 2
cover: "/images/sts-admin-portal.webp"
coverAlt: "STS Admin Portal interface"
schemaType: SoftwareSourceCode
---
## Problem

STS staff need one operational system for candidates, staff records, applications, and reporting, with access limited by role.

## What I did

I built and maintained a production Angular and Node.js/Express application used as the operational backbone at SIBA Testing Services. It includes role-based authentication and authorization, application lifecycle management, configurable dashboards, and analytics views that administrative staff use daily.

Release work for this class of portal moved off manual `scp` / `deploy.bat` copies onto AWS CodePipeline, with staging, security scans, manual approval, and rollback.

## Stack

Angular, Node.js, Express, SQL Server, AWS RDS.

## Outcome

Administrative staff run day-to-day candidate and application operations from this portal.
