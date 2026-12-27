---
title: "Exam Result Analyzer"
tagline: "Turns a large unstructured PDF result list into searchable district-level data."
description: "pdfplumber pipeline and interactive table for Junior Science Teacher (BPS-14) results."
category: Data
stack:
  - Python
  - pdfplumber
  - Pandas
  - Data Visualization
featured: false
order: 9
schemaType: SoftwareSourceCode
---
## Problem

For the Junior Science Teacher (BPS-14) post under SE&LD Sindh, results were published as a large unstructured PDF. Administrators could not easily query district-level candidate rows.

## What I did

I wrote a parsing pipeline with pdfplumber to extract structured district-level candidate data, then built an interactive table with charts so the same records could be searched and compared.

## Stack

Python, pdfplumber, Pandas, data visualization.

## Outcome

A static PDF result list became structured data that administrators can query.
