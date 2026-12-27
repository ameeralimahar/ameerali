---
title: "Wifi-Densepose"
tagline: "Classical machine-learning study of pose estimation from WiFi CSI, without a camera."
description: "Learning implementation of DensePose-from-WiFi using Python and Scikit-learn rather than the paper's CNN pipeline."
category: AI-ML
stack:
  - Python
  - Scikit-learn
  - NumPy
  - Pandas
featured: false
order: 12
repo: "https://github.com/ameeralimahar/Wifi-Densepose"
cover: "/images/wifi-densepose.webp"
coverAlt: "Wifi-Densepose project image"
schemaType: SoftwareSourceCode
---
## Problem

Camera-based pose estimation needs a line of sight and raises privacy issues. Research on DensePose from WiFi asks whether Channel State Information (CSI) from radio reflections can recover body pose and shape.

## What I did

I implemented a learning exercise around that idea. The pipeline preprocesses CSI amplitude and phase, extracts features, and maps those features to pose-related outputs with Python and classical machine learning (Scikit-learn), plus NumPy and Pandas for signal preprocessing. This is a simpler classical approach, not the deep CNN architecture in the original paper.

## Stack

Python, Scikit-learn, NumPy, Pandas.

## Outcome

The repository documents the signal-processing and classical ML path from CSI features to pose-related outputs. Source: [ameeralimahar/Wifi-Densepose](https://github.com/ameeralimahar/Wifi-Densepose).
