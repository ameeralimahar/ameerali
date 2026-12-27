---
title: "STS Candidate Portal"
tagline: "Public exam portal at apply.sts.net.pk, later served from S3 and CloudFront."
description: "Candidate-facing STS portal for registration, applications, documents, and status tracking."
category: Cloud
stack:
  - Angular
  - Node.js
  - SQL Server
  - AWS S3
  - CloudFront
  - IIS
featured: true
order: 1
demo: "https://apply.sts.net.pk/"
cover: "/images/sts-candidate-portal.webp"
coverAlt: "STS Candidate Portal interface"
schemaType: SoftwareSourceCode
---
## Problem

Exam candidates need a public place to register, submit applications, manage a profile, upload documents, and follow application status from submission through verification and results. The portal lives at [apply.sts.net.pk](https://apply.sts.net.pk/).

## What I did

I built and maintained the candidate portal as one of the core STS systems: an Angular frontend with a Node.js and SQL Server backend on AWS. As DevOps engineer I later migrated the candidate frontend from IIS to S3 and CloudFront. That change costs about $5/month, removed about 350 GB/month of EC2 egress, and lifted mobile Lighthouse from 59 to 79.

The same portal is covered by the automated release work on the resume: CodePipeline stages for build, staging, security tests, manual approval, production, and rollback, plus GitHub Actions with OIDC instead of stored AWS keys.

## Stack

Angular, Node.js, SQL Server, AWS (S3, CloudFront, and the earlier IIS hosting).

## Outcome

Candidates can follow an application through its lifecycle on the live portal. The frontend is now a static site on S3 and CloudFront rather than files served from the Windows/IIS host.
