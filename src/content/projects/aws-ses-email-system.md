---
title: "AWS SES Email Delivery System"
tagline: "HTML email with attachments through AWS Lambda and SES."
description: "Serverless email sending for STS candidate communications via Lambda and SES SMTP."
category: Cloud
stack:
  - Node.js
  - AWS Lambda
  - AWS SES
  - boto3
featured: true
order: 4
schemaType: SoftwareSourceCode
---
## Problem

STS needs to send HTML email, including messages with image attachments, from the institution's verified domain.

## What I did

I built a serverless sender on AWS Lambda that delivers HTML email through AWS SES SMTP. The work included SES-specific SMTP credential generation (distinct from IAM access keys), environment variables, function timeout tuning, and the correct SMTP call sequence. Mail is sent from the verified domain via the `ap-southeast-1` SES endpoint.

Related production work on the resume includes MDCAT 2026 admit-card emails to 34,233 candidates via AWS SES, with a 94.63% delivery rate, and SES/Python HTML approval emails used in the release process.

## Stack

Node.js, AWS Lambda, AWS SES, boto3.

## Outcome

Candidate and operational email can be sent from Lambda through SES without a dedicated mail server.
