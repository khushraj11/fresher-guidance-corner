# Fresher Guidance Corner
### Team 08 | INT335 Design Thinking | CP5 Prototype | P03 – First Fifteen Days

---

> **DEMO PROTOTYPE** – This app contains sample content only. No real LPU data, policies, contacts, or verified guidance is stored here. All placeholder details must be verified from official LPU sources before use.

---

## What Was Built

A mobile-first responsive web prototype named **Fresher Guidance Corner** for first-year LPU students.

### Student screens
| Route | Screen |
|-------|--------|
| `/` | Welcome / Landing page |
| `/home` | Home with topic categories and search |
| `/category/:id` | Topic-specific FAQ list with filters |
| `/faq/:id` | FAQ answer detail with source label |
| `/ask` | Anonymous question submission form |
| `/confirmation` | Submission confirmation + reference code |
| `/help` | Get more help / contact directory |

### Demo reviewer route
| Route | Screen |
|-------|--------|
| `/reviewer` | Reviewer dashboard — view, answer, approve/reject questions |

---

## Setup & Running

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev
```

Then open **http://localhost:5173** in your browser.

```bash
# Build for production preview
npm run build && npm run preview
```

---

## How to Demonstrate the Main User Flow

1. **Open the app** on a phone-sized screen (use Chrome DevTools mobile emulator if needed).
2. On the **Welcome** page click *Explore Guidance* or *Ask a Question*.
3. On **Home**, tap a category card (e.g. *Academics & Attendance*) → browse demo FAQs.
4. Click a FAQ to see the **answer detail** with source and "Reviewed for demo" label.
5. Go back to **Home**, click *Ask anonymously* (or navigate directly to `/ask`).
6. Choose a category, type a question (no name required), and submit.
7. **Confirmation page** shows a demo reference code and explains pending review.
8. Click the **🔧 Reviewer** link in the top bar (or go to `/reviewer`).
9. In the reviewer dashboard, the new question appears as *Pending*.
10. Click the question → write an answer → add a source note → click **Approve & Publish**.
11. Return to the student side, navigate to the same category → the approved answer now appears.
12. **Test a failure path**: submit the question form with the question field empty → see validation error.

---

## Data Reset Instructions

In the demo reviewer area (`/reviewer`), click **🗑 Reset Demo Data** to remove all submitted questions and restore seed FAQs only.

Alternatively, open your browser DevTools → Application → Local Storage → delete the keys `fgc_faqs` and `fgc_questions`.

---

## Known Limitations

- **No real backend.** All data is stored in browser `localStorage`. Clearing browser data resets the prototype.
- **No authentication.** The reviewer route is accessible to anyone with the URL — real deployment needs proper auth.
- **Placeholder contacts.** All office names, locations, emails, URLs, and response times in `/help` are `[PLACEHOLDER]` and must be verified.
- **Demo content labels.** FAQ answers are prefixed with `[DEMO CONTENT – verify before use]`.
- **No real anonymity guarantee.** The form collects no identifying fields, but browser and hosting platforms may retain technical logs. The app states this honestly.

---

## Placeholders Team 08 Must Verify Before Use

- [ ] Academic Affairs Office — building, floor, room, hours
- [ ] IT Helpdesk — location, email, portal ticket URL
- [ ] Hostel Administration — warden contact, block, office hours
- [ ] Student Services Desk — location, contact, working hours
- [ ] Counselling Centre — contact details
- [ ] All FAQ answers (marked `[DEMO CONTENT]`) — replace with verified guidance

---

## Manual Test Checklist

- [ ] Welcome page loads; both primary buttons navigate correctly
- [ ] All 5 category cards on Home navigate to their FAQ list
- [ ] Search on Home returns matching FAQs; "no results" state shown when no match
- [ ] Empty category shows empty state with "Ask anonymously" CTA
- [ ] FAQ detail shows answer, source note, and "Reviewed for demo" badge
- [ ] Ask form rejects empty category or short question with clear error messages
- [ ] Successful submission shows confirmation page with reference code
- [ ] Reviewer dashboard shows Pending / Published / Rejected counts
- [ ] Approving a question (with answer + source) publishes it and it appears in student FAQs
- [ ] Rejecting a question removes it from Pending; it does not appear in public FAQs
- [ ] Reviewer: attempting to approve without answer/source shows validation error
- [ ] Get more help page shows all placeholders labelled correctly
- [ ] No console errors on any route
- [ ] App is usable on mobile-width screen (375px)
- [ ] All buttons have visible focus states (keyboard navigation works)

---

## Technology Stack

| Tool | Version | Reason |
|------|---------|--------|
| React | 18 | Component-based UI |
| Vite | 6 | Fast dev server + build |
| React Router | 6 | Client-side routing |
| localStorage | — | Simple demo persistence, no backend needed |

No paid services, secret API keys, or external databases are required.

---

## CP5 Evidence Checklist (from spec)

- [x] Working rough prototype with 7 student screens + 1 reviewer screen
- [x] End-to-end main path: question → review → published answer
- [x] Anonymous form (no identity fields)
- [x] Submission confirmation with reference code
- [x] Demo reviewer area with approve/reject workflow
- [x] Demo seed FAQs across all 5 categories
- [x] Loading, empty, success, and error states
- [x] Mobile-first responsive layout
- [x] README with setup, routes, demo instructions, reset instructions, limitations
- [ ] Prototype screenshots/photos — capture after running (not fabricated)
- [ ] 5+ first-year students identified/arranged for CP6 user test

> Do not attach fabricated test logs. CP5 is prototype readiness; real user testing happens in CP6.

---

*Team 08 | INT335 Design Thinking | Lovely Professional University | P03 – First Fifteen Days*
