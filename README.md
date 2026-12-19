# RebuttalOS - Peer-Review Revision Tracker

A lightweight, browser-only workspace for organizing peer-review comments, tracking manuscript revisions, and compiling submission-ready point-by-point response letters.

**Live Tool:** https://adityanarayansharma.github.io/rebuttal-os/

## Why This Exists
Managing 30–50 overlapping comments across multiple reviewers in a plain Word document is tedious and error-prone. RebuttalOS structures the revision workflow without using AI to write your science and without ever sending confidential review reports to a server.

## Verifiable Privacy (Zero-Server Architecture)
- **100% Local Execution:** Runs entirely in your browser as a single static HTML file. No backend, no database, no analytics, and no AI APIs.
- **Browser-Enforced Network Lock:** Includes a strict Content Security Policy (`connect-src 'none'`) that instructs your browser to block all outbound network requests. Verify it live using **Privacy Shield → Run Network Isolation Test**.
- **Offline Mode:** Click **Offline App** in the top bar to download a standalone `.html` copy and run it with your Wi-Fi turned off.

## Features
- **War Room Dashboard:** Live manuscript deadline countdown, readiness ring, decision mix breakdown, clickable reviewer progress bars, drag-and-drop **Effort × Impact 2×2 Matrix**, and an **Overlaps & Contradictions Radar**.
- **Revision Workspace:** Split-pane editor with locked-by-default verbatim reviewer quotes, **Atomic Split (a/b)** for multi-part paragraphs, editorial tips for *Respectfully Declined* decisions, and bidirectional cross-reviewer linking.
- **Decision Letter Parser:** Paste raw Editor and Reviewer emails to automatically split them into numbered comment cards.
- **Export Studio:** Compile and export clean point-by-point response letters to **Word (`.doc`)**, **Overleaf-ready LaTeX (`.tex`)**, **Markdown (`.md`)**, **Print/PDF**, or share `.json` project backups with co-authors.

## License
MIT License. Free to use, modify, and share.
