---
title: "How I Built an Automated OMR Grading System with OpenCV"
description: "A computer-vision pipeline that grades bubble-sheet answer forms, including skewed scans, uneven lighting, and ambiguous marks."
date: 2026-07-01
cover: "/images/post-omr.webp"
coverAlt: "Laptop showing a software project, used as the OMR article cover"
---

## The problem

At SIBA Testing Services, printed answer sheets had to be graded by hand. That process is slow and easy to get wrong when a cycle includes a large stack of sheets. I worked on automating the read.

## The approach

The solution needed to handle real scan quality: skewed sheets, uneven lighting, low-resolution scans, and candidates who marked answers ambiguously. Classical computer vision with OpenCV is a good fit here. It is fast, deterministic, and inspectable when a sheet fails.

## Pipeline overview

The pipeline works in four stages:

- **Pre-processing:** grayscale conversion, Gaussian blur for noise reduction, and adaptive thresholding for uneven lighting.
- **Sheet detection and alignment:** contour detection to find the answer-sheet boundary, then a four-point perspective transform so the sheet is viewed from above regardless of scan angle.
- **Bubble detection:** locate bubbles with a Hough circle transform or contour-area filtering, then map each bubble to its question and option.
- **Scoring:** for each question, measure the filled-pixel ratio inside each bubble. The bubble with the highest ratio above a threshold is the selected answer. If no bubble crosses the threshold, or two bubbles are close, the question is flagged for manual review.

## The confidence layer

The important design choice was a confidence threshold rather than silently picking the best guess. When the difference between the top two bubbles is small — the candidate may have erased or double-marked — the system flags the answer for human review instead of auto-scoring it. That matters in high-stakes exams.

```python
def score_question(bubble_fills, threshold=0.5, confidence_gap=0.15):
    sorted_fills = sorted(enumerate(bubble_fills), key=lambda x: x[1], reverse=True)
    best_idx, best_fill = sorted_fills[0]
    second_fill = sorted_fills[1][1] if len(sorted_fills) > 1 else 0

    if best_fill < threshold:
        return None, "unanswered"
    if (best_fill - second_fill) < confidence_gap:
        return None, "ambiguous"
    return best_idx, "confident"
```

## Lessons learned

The hardest part was not the algorithm. It was the long tail of production scans: torn or crumpled sheets, extreme angles, and gel pens that bleed through. Those cases do not show up in tidy test data.

The practical response is a flagging system that keeps a person in the loop for uncertain marks, rather than trying to force every edge case through the scorer.
