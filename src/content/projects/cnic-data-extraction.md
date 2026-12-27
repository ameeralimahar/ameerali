---
title: "CNIC Data Extraction & Verification"
tagline: "OCR and field checks for Pakistani CNIC images, with a public demo."
description: "Extracts CNIC fields from uploaded images and supports identity-document verification workflows."
category: AI-ML
stack:
  - Python
  - OpenCV
  - OCR
  - AWS S3
  - AWS RDS
  - boto3
featured: true
order: 5
demo: "https://cnic-text-extractor.vercel.app"
cover: "/images/cnic-extraction-1.webp"
coverAlt: "CNIC data extraction interface"
gallery:
  - src: "/images/cnic-extraction-1.webp"
    alt: "CNIC extraction screen"
  - src: "/images/cnic-extraction-2.webp"
    alt: "CNIC extraction detail view"
  - src: "/images/cnic-extraction-3.webp"
    alt: "Extracted CNIC fields"
  - src: "/images/cnic-extraction-4.webp"
    alt: "CNIC extraction result strip"
schemaType: SoftwareSourceCode
---
## Problem

Candidates submit identity documents that staff must read and compare with profile data. Manual transcription is slow, and poor scans make fields hard to trust.

## What I did

I built a verification pipeline for CNIC and similar national ID images: deskewing, glare and noise reduction, OCR text extraction, and field validation. Low-confidence extractions and mismatches are flagged for manual review. Python/boto3 jobs query SQL Server on AWS RDS and sync candidate documents to and from AWS S3.

A public demo of the extractor is at [cnic-text-extractor.vercel.app](https://cnic-text-extractor.vercel.app). Upload a clear CNIC image to extract the printed details.

## Stack

Python, OpenCV, OCR, AWS S3, AWS RDS, boto3.

## Outcome

Document images can be turned into structured fields, with uncertain reads held for a person to check rather than accepted silently.
