# RebuttalOS - Peer-Review Revision Workspace

A clean, browser-only workspace for organizing peer-review comments, triaging revisions on an interactive 2×2 matrix, and compiling submission-ready point-by-point response letters.

**Live Tool:** https://adityanarayansharma.github.io/rebuttal-os/

## Why RebuttalOS?
Managing 30-50 overlapping comments across multiple reviewers in a plain Word document is tedious and error-prone. RebuttalOS gives researchers a calm, structured workflow without using AI to write their science and without ever sending confidential review reports to a server.

## Verifiable Privacy (Zero-Server Architecture)
- **100% Local Execution:** Pure static `index.html`, `styles.css`, and `app.js`. No backend, no database, no analytics, and no AI APIs.
- **Browser-Enforced Network Lock:** Ships with a strict Content Security Policy (`connect-src 'none'`) that instructs your browser to block all outbound network requests. Verify it live via **Local Only → Run Live Network Isolation Test**.
- **Works Offline:** Download or clone this repository and double-click `index.html` with your Wi-Fi turned off.

## Key Features
- **Clean Start & 4-Step Guide:** Starts blank with clear instructions and an optional *Preview with Sample Data* mode.
- **Decision Letter Parser:** Paste raw Editor and Reviewer emails to auto-split into locked, verbatim comment cards.
- **Interactive Overview:** Live readiness ring, editorial decision breakdown, clickable reviewer progress bars, drag-and-drop **Effort × Impact 2×2 Matrix**, and an **Overlaps & Contradictions Radar**.
- **Revision Workspace:** Keyboard shortcuts (`J`/`K` navigate, `/` search, `N` new), **Atomic Split (a/b)** for multi-part paragraphs, live word counts, and bidirectional cross-reviewer linking.
- **Export Studio:** One-click exports to **Word (`.doc`)**, **Overleaf-ready LaTeX (`.tex`)**, **Markdown (`.md`)**, **Print/PDF**, and **`.json`** backups for co-authors.

## Repository Structure
```text
rebuttal-os/
├── index.html      # Semantic application layout & CSP header
├── styles.css      # Editorial design system & responsive print styles
├── app.js          # Client-side state, parser, matrix, & multi-format exporters
├── README.md       # Documentation
├── LICENSE         # MIT License
└── .nojekyll       # Direct static GitHub Pages deployment
```

## License
MIT License. Free to use, modify, and share.
