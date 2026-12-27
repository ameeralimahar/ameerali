---
title: "Hostelerz"
tagline: "Hostel and mess management for residents, rooms, billing, and meals."
description: "Flutter and Firebase dashboard for hostel occupancy, billing ledgers, and meal subscriptions."
category: Full-Stack
stack:
  - Flutter
  - Firebase
  - Android
  - Google authentication
featured: false
order: 8
schemaType: SoftwareSourceCode
---
## Problem

Hostel owners tracking residents, rooms, rent, mess fees, and profit and loss on paper or spreadsheets lose the thread of partial payments and mid-month admissions.

## What I did

I led development of Hostelerz, a Flutter dashboard for Android and web. Firestore data is scoped by the hostel owner's Firebase Authentication user ID so one database can serve multiple hostels. Billing uses a ledger of individual payments (amount, date, method) instead of a paid/unpaid flag, and matching income entries feed the profit and loss register.

A date helper on the admission form prorates room rent and mess fees when a resident joins mid-month, with a manual override. Android builds include biometric or PIN lock screens. Owners can generate PDF receipts and share dues or house rules. Release APK signing reads a base64 keystore from environment variables so CI builds such as Codemagic do not need the keystore committed to git.

## Stack

Flutter, Firebase Authentication, Cloud Firestore, Android.

## Outcome

Owners can run occupancy, billing history, and meal subscriptions from one dashboard, including offline-cached writes that sync when the device reconnects.
