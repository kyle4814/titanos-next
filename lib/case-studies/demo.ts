// Demo case studies: sample work built on invented data to show how the work is done. No client, no real business results.
// Source: dated build folders from 4 December 2026; every figure is read from the demo's own test run on that date.
import type { CaseStudy } from "../caseStudies.ts";

export const DEMO_CASES: CaseStudy[] = [
  {
    "slug": "ai-app-production-readiness-review",
    "label": "SYNTHETIC",
    "sector": "Demo project: AI-built app production-readiness review and fixes",
    "title": "Demo project: a 25-point production-readiness review of an AI-built app",
    "teaser": "Demo project: a synthetic Lovable-style app scored 4 of 25 on a ship-readiness review, then 23 of 25 after five fixes backed by tests.",
    "cover": "/case-studies/demo-ai-app-production-readiness-review-1-1-failing-tests.webp",
    "coverAlt": "Terminal output showing seven regression tests failing against the original synthetic notes app",
    "facts": [
      [
        "4 to 23 of 25",
        "review score before and after five fixes, measured in the demo on 4 December 2026"
      ],
      [
        "7 of 7",
        "regression tests: 7 failed before the fixes, all 7 passed after"
      ],
      [
        "2",
        "items left open on purpose and listed in the report: session expiry or logout, and a database index"
      ]
    ],
    "brief": "Imagine someone has built a small notes app with an AI tool such as Lovable or Bolt. It works on their screen. They want to know whether it is ready for real users, and they want the worst problems fixed with proof.",
    "built": [
      "A synthetic notes API (signup, login, create, read and list notes) written the way AI tools often leave things: a secret key in the source, SQL built from strings, plain-text passwords, guessable session tokens, no input limits, no ownership check and error messages that leak internals.",
      "Then I did the actual job: a 25-point review script covering secrets, login and sessions, input validation, error handling, database rules and performance basics, a ranked report, five fixes and seven regression tests.",
      "The review script runs 25 checks. Some read the source and others probe the running app, for example by trying a SQL injection at login or reading one user's note as another user. Each check has a severity from P0 (fix now) to P3 (tidy up).",
      "The five fixes were: secrets moved to the environment, parameterised queries with hashed passwords, unguessable session tokens, input validation with safe error messages, and an ownership check on every note. Each fix has a test that fails on the original code and passes on the fixed code.",
      "What a client gets: The 25-point review with every check marked pass or fail.",
      "A ranked fix report, worst problems first, with the reason for each.",
      "Fixes for the worst problems, each with a regression test.",
      "A receipt that says what was tested, what was not, and the exact commands to re-run everything yourself.",
      "I use AI-assisted tools in my work, and every change is checked by tests before it reaches you. I cannot promise a bug-free app. I can promise a clear process and proof."
    ],
    "speed": "This demo took a single working session. Turnaround for a real app depends on its size, and I confirm it before you order.",
    "cost": "No client money and no paid services were involved. The demo was built and run on my own machine, and no dollar figure per build is claimed. Anything that runs live for a client runs on the client's own accounts and keys, so their usage is never fronted by us.",
    "tested": "Measured in this demo only:. Review score: 4 of 25 before, 23 of 25 after. Regression tests: 7 failed before, 7 passed after. Two items stay open on purpose and are in the report: session expiry or logout, and a database index. The score also moved on a few checks I did not fix one by one, such as the list query, because the five fixes touched that code.",
    "shots": [
      {
        "src": "/case-studies/demo-ai-app-production-readiness-review-1-1-failing-tests.webp",
        "alt": "Terminal output showing seven regression tests failing against the original synthetic notes app"
      },
      {
        "src": "/case-studies/demo-ai-app-production-readiness-review-2-2-ranked-report.webp",
        "alt": "Ranked ship-readiness report listing 25 checks by severity with before and after results"
      },
      {
        "src": "/case-studies/demo-ai-app-production-readiness-review-3-3-passing-tests.webp",
        "alt": "Terminal output showing all seven regression tests passing after the fixes"
      }
    ],
    "wide": true,
    "note": "Demo project. This is sample work made to show how I review and fix an app. The app is synthetic and invented by me, with no client behind it. Every number below was measured in the demo on 4 December 2026."
  },
  {
    "slug": "ai-course-or-training-app-with-coach",
    "label": "SYNTHETIC",
    "sector": "Demo project: Training course app with AI coach and progress tracking",
    "title": "Demo project: a sales course app with quiz, progress and an AI role-play coach",
    "teaser": "Demo project: a 5-lesson course with quizzes, saved progress and a role-play coach stub, built on synthetic content.",
    "cover": "/case-studies/demo-ai-course-or-training-app-with-coach-1-1-lesson.webp",
    "coverAlt": "Lesson one of the demo sales course with a sidebar listing five lessons and a coach",
    "facts": [
      [
        "10 of 10",
        "automated tests passed with Node, covering lesson and question counts, answer keys, progress maths, saved progress and coach scoring"
      ],
      [
        "20% to 100%",
        "progress after one perfect lesson, then after all five, on invented content"
      ],
      [
        "5 of 5 and 0 of 5",
        "coach score for a strong sample call and a weak one"
      ],
      [
        "10.9 KB",
        "the whole app, three files"
      ]
    ],
    "brief": "A small business wants to train new sales staff without paying for a big learning platform. The ask I set myself: five short lessons, a quiz after each, progress that survives closing the browser, and a practice call where a coach plays a hesitant buyer and scores the answer.",
    "built": [
      "A single-page course app in plain HTML, CSS and JavaScript, no framework and no server. The course is called \"Discovery Calls That Convert\" and has five lessons: opening with the buyer's world, asking better questions, handling price early, treating objections as information, and asking permission to close. Each lesson has three quiz questions.",
      "The role-play coach is a stub. A fictional buyer (a 12-person plumbing business owner) replies from a script, and the coach scores your side of the call against five checks. It makes no AI model call in this demo.",
      "Progress is stored in the browser, so closing the tab loses nothing. A lesson counts as passed at two correct answers out of three, and the progress bar is the share of passed lessons. The coach checks whether you said why you called, how you found them, asked an open question, handled price plainly and used a permission close.",
      "In a live build the scripted replies would be swapped for a model on your own API key, so you control the running cost. Progress could move to a database with logins. Both are the next step, not part of this demo.",
      "What a client gets: Your own lessons and quizzes in place of mine, in your wording",
      "Progress tracking that fits how you check on staff",
      "A role-play coach tuned to your real objections, with your own AI key if you want a live model",
      "The source files, so you are not locked in to a platform",
      "A short handover note covering how to edit lessons yourself"
    ],
    "speed": "The demo was built and tested in one session. A first working version of a client course of this size usually takes a few days once I have your lesson material, with changes after that agreed as we go.",
    "cost": "No client money and no paid services were involved. The demo was built and run on my own machine, and no dollar figure per build is claimed. Anything that runs live for a client runs on the client's own accounts and keys, so their usage is never fronted by us.",
    "tested": "I wrote 10 automated tests covering lesson and question counts, answer keys, the progress maths, persistence between sessions and coach scoring. All 10 passed when I ran them with Node. A perfect run of one lesson moved progress to 20 percent, and all five took it to 100 percent. A strong sample call scored 5 of 5 on the coach and a weak one scored 0 of 5. The whole app is three files totalling about 10.9 KB, and the three screenshots here were captured from it in a headless browser. Those numbers describe this demo on invented content. They are not results from a real training programme.",
    "shots": [
      {
        "src": "/case-studies/demo-ai-course-or-training-app-with-coach-1-1-lesson.webp",
        "alt": "Lesson one of the demo sales course with a sidebar listing five lessons and a coach"
      },
      {
        "src": "/case-studies/demo-ai-course-or-training-app-with-coach-2-2-quiz-progress.webp",
        "alt": "Quiz result showing three of three correct and a progress bar at 60 percent complete"
      },
      {
        "src": "/case-studies/demo-ai-course-or-training-app-with-coach-3-3-coach.webp",
        "alt": "Role-play chat with a fictional plumbing business owner and a coach score of 5 of 5"
      }
    ],
    "wide": true,
    "note": "Demo project. This is a build I made to show what I deliver. It uses synthetic content I wrote myself. There is no client, no real company and no real learner data."
  },
  {
    "slug": "ai-email-triage-assistant",
    "label": "SYNTHETIC",
    "sector": "Demo project: AI email triage assistant (drafts replies, never sends)",
    "title": "AI email triage assistant: demo that drafts replies and never sends",
    "teaser": "Demo project: a script sorts a 30-email synthetic inbox into labels and drafts replies for review. Nothing is ever sent.",
    "cover": "/case-studies/demo-ai-email-triage-assistant-1-triage-table.webp",
    "coverAlt": "Table of 30 synthetic emails sorted by priority, with coloured labels for Urgent, Billing, Support, Sales, Scheduling, Other and Spam",
    "facts": [
      [
        "30 emails",
        "synthetic emails sorted in 0.0023 seconds on my machine"
      ],
      [
        "26 drafts, 0 sent",
        "drafts written for review; nothing is ever sent"
      ],
      [
        "9",
        "tests pass, including one that checks nothing is ever marked as sent"
      ],
      [
        "30 of 30",
        "labels matched my own answer key, which is a weak claim because I tuned the rules on the same 30 emails"
      ]
    ],
    "brief": "A small business owner wants their inbox sorted before they open it. Urgent things first, spam out of the way, and a sensible first reply ready for each real message. The hard rule: the assistant drafts, a human sends. It must never send on its own.",
    "built": [
      "A short Python script that reads an inbox, labels each email, puts the most important first, and writes a draft reply for every message that needs one. It outputs a JSON file, a triage table and a page of drafts. There is also a test file.",
      "Each email gets one of seven labels: Urgent, Billing, Support, Sales, Scheduling, Other or Spam. Emails are ordered by priority, so a \"checkout is down\" message sits above a newsletter. Each label has a reply template that uses the sender's first name, and every draft is stamped \"DRAFT, not sent\". Spam gets no draft at all.",
      "The model call is a stub. In this demo it is a simple set of keyword rules, so it runs offline and costs nothing. The classifier is a single function you can swap, so on a real job I would plug in a language model there and keep everything else the same. Sending is not part of the script: there is no mail-sending code in it, and a test checks for that.",
      "What a client gets: A working triage script set up for your categories and your tone of voice.",
      "Draft replies that sit waiting for your review. You press send, never the tool.",
      "A simple report showing what came in and how it was labelled.",
      "Tests, plain notes on how to change the rules, and a clear handover.",
      "The option of a language model behind it, once we have checked it on a sample of your own mail with your permission."
    ],
    "speed": "For a real client, a first working version on a sample you share is usually a couple of days, then a round of changes after you have used it.",
    "cost": "No client money and no paid services were involved. The demo was built and run on my own machine, and no dollar figure per build is claimed. Anything that runs live for a client runs on the client's own accounts and keys, so their usage is never fronted by us.",
    "tested": "30 emails sorted in 0.0023 seconds on my machine. Labels: 2 Urgent, 5 Billing, 6 Support, 9 Sales, 1 Scheduling, 3 Other, 4 Spam. 26 drafts written, 0 sent. 9 tests pass, including one that checks nothing is ever marked as sent. The labels matched my hand-written answer key on 30 of 30. That is a weak claim, because I tuned the keyword rules on these same 30 emails. A real inbox will be messier, and a real model would need testing on your own mail before anyone relies on it.",
    "shots": [
      {
        "src": "/case-studies/demo-ai-email-triage-assistant-1-triage-table.webp",
        "alt": "Table of 30 synthetic emails sorted by priority, with coloured labels for Urgent, Billing, Support, Sales, Scheduling, Other and Spam"
      },
      {
        "src": "/case-studies/demo-ai-email-triage-assistant-2-draft-replies.webp",
        "alt": "Grid of draft reply cards for urgent, billing and sales emails, each marked as a draft that has not been sent"
      }
    ],
    "wide": true,
    "note": "Demo project. Everything below uses 30 synthetic emails I wrote for this demo. No real inbox, company or customer is involved."
  },
  {
    "slug": "ai-lead-capture-booking-assistant",
    "label": "SYNTHETIC",
    "sector": "Demo project: AI lead capture and booking assistant (chat widget to CRM)",
    "title": "AI lead capture and booking assistant for a trades business (demo project)",
    "teaser": "Demo project: a website chat widget that qualifies a trades lead, scores it, offers booking slots and writes a CRM record.",
    "cover": "/case-studies/demo-ai-lead-capture-booking-assistant-1-chat.webp",
    "coverAlt": "Chat widget for a fictional plumbing business showing a completed conversation, a booked slot and a saved record reference",
    "facts": [
      [
        "5 of 5",
        "synthetic conversations finished with a saved record and a booked slot, driven in headless Chromium on 4 December 2026"
      ],
      [
        "0",
        "slots double booked across the five bookings"
      ],
      [
        "3 HOT, 1 WARM, 1 COLD",
        "scores of 90, 80, 75, 55 and 20 from a simple readable rule"
      ]
    ],
    "brief": "A small trades business loses leads when nobody answers the website enquiry form until the next morning. The brief I set myself: a chat widget that asks the right questions, tells hot leads from cold ones, offers real booking slots, and leaves a clean record the office can act on.",
    "built": [
      "A single-page chat widget for a fictional plumber, Northside Plumbing.",
      "A small Python server (standard library only) that serves the widget, offers booking slots and writes each lead to a CSV file that stands in for a CRM.",
      "A CRM view of that CSV, so the office can see every lead, its score and its booked slot.",
      "A test driver that runs the real widget in a headless browser for five synthetic leads.",
      "The widget asks six short questions: job type, urgency, suburb, rough budget, name and mobile number. The phone number is checked before the chat moves on. A simple, readable score adds points for urgency, job type and budget, then labels the lead HOT, WARM or COLD. The assistant then offers the next five free slots, never one already taken, and confirms the booking with a reference number.",
      "This demo uses fixed rules, not a language model. That is deliberate: the questions are predictable for a trade, the cost per lead is nil and the behaviour is easy to audit. A model can be added for free-text enquiries when a job needs it.",
      "What a client gets: A widget styled to your brand and placed on your site.",
      "Questions and scoring rules written around your trade, your service area and your pricing.",
      "Leads delivered where you already work: a Google Sheet, your CRM, or an email to the office.",
      "Booking slots read from your calendar, with your working hours and travel buffers respected.",
      "Plain-English notes on how the scoring works, so you can change it yourself.",
      "I would not touch your existing systems beyond the connection you approve, and the widget only stores what the customer types into it."
    ],
    "speed": "A comparable build, with your questions, one CRM or sheet connection and a calendar link, is typically a few days of work once I have your service list and hours. If this looks like what your enquiries need, send me your service list and I will tell you what I would change.",
    "cost": "No client money and no paid services were involved. The demo was built and run on my own machine, and no dollar figure per build is claimed. Anything that runs live for a client runs on the client's own accounts and keys, so their usage is never fronted by us.",
    "tested": "I ran five synthetic leads through the real widget, with every click and keystroke driven in headless Chromium. On 4 December 2026:. 5 of 5 conversations finished with a saved record and a booked slot. No slot was double booked across the five bookings. The scores came out at 90, 80, 75, 55 and 20, giving 3 HOT, 1 WARM and 1 COLD. The saved record timestamps span about 9 seconds from first to last lead, because the script clicks and types instantly. Real people type slower, so that is not a claim about customer time. These figures describe a test with invented data, not live business results.",
    "shots": [
      {
        "src": "/case-studies/demo-ai-lead-capture-booking-assistant-1-chat.webp",
        "alt": "Chat widget for a fictional plumbing business showing a completed conversation, a booked slot and a saved record reference"
      },
      {
        "src": "/case-studies/demo-ai-lead-capture-booking-assistant-2-chat2.webp",
        "alt": "Second synthetic conversation for a blocked drain enquiry, ending with a booked slot"
      },
      {
        "src": "/case-studies/demo-ai-lead-capture-booking-assistant-3-crm.webp",
        "alt": "CRM stub table listing five synthetic leads with score, tier and booked slot"
      }
    ],
    "wide": true,
    "note": "Demo project. Everything here is synthetic. The business, the people, and the phone numbers are invented (suburb names are real public places). No client work is shown."
  },
  {
    "slug": "ai-mvp-web-app-build",
    "label": "SYNTHETIC",
    "sector": "Demo project: AI-powered MVP / web app built to production standard",
    "title": "Demo project: a quote builder MVP in Next.js and TypeScript",
    "teaser": "Demo project: a small Next.js and TypeScript quote tool on synthetic data, with 10 passing tests and phone and desktop screenshots.",
    "cover": "/case-studies/demo-ai-mvp-web-app-build-1-desktop-quote-builder.webp",
    "coverAlt": "Desktop view of the quote builder demo: a service list on the left and a live quote with GST, callout and deposit on the right",
    "facts": [
      [
        "10 of 10",
        "automated tests passed in about 2.3 seconds on my machine, 4 December 2026"
      ],
      [
        "$666.60",
        "worked example on screen (3 pipe metres, 2 taps, 1 inspection in the middle zone), with a $133.32 deposit, matching the rules"
      ],
      [
        "2 widths",
        "the same screen captured at 1280 px and at phone width (390 px)"
      ]
    ],
    "brief": "I set myself the brief a small trade business might give me: \"We quote jobs by hand and get the GST and deposit wrong. We need a simple tool to build a quote on the spot, on a phone or a laptop.\" No logins, nothing stored, and it has to be simple to host.",
    "built": [
      "A single-page quote builder in Next.js and TypeScript. You pick services and quantities, choose a service zone, tick a same-day option and set a deposit percentage. The quote updates as you type, with GST, callout fee and deposit shown line by line.",
      "The price book is invented for the demo (a made-up plumbing-style list). No real business, brand or customer appears anywhere.",
      "The pricing rules live in one plain TypeScript file, separate from the screen. That keeps the maths easy to test and easy to change when a client's prices change. It handles the awkward cases up front:",
      "minimum quantities per item",
      "unknown items or zones",
      "deposits outside 0 to 100 percent",
      "zero and negative quantities",
      "rounding to the cent, so totals never drift",
      "The project is configured as a static export, so it is designed to sit on any basic host with no server to maintain. I have not published this demo.",
      "What a client gets: the full source code, in your own repository",
      "the tests that prove the pricing rules, so future changes do not break them",
      "a build set up for simple hosting, with a short note on how to host it",
      "a layout that works on phone and desktop",
      "plain-English handover notes, so you are not stuck relying on me",
      "For a real project I would swap the demo data for yours, add whatever sign-in, payments or email you need, and agree the scope before I start."
    ],
    "speed": "A small tool like this is a short job. Larger builds with logins, a database or payments take longer. I confirm the scope and timing with you before I start.",
    "cost": "No client money and no paid services were involved. The demo was built and run on my own machine, and no dollar figure per build is claimed. Anything that runs live for a client runs on the client's own accounts and keys, so their usage is never fronted by us.",
    "tested": "These are readings from this one demo, taken on 4 December 2026 on my own machine:. 10 of 10 automated tests passed in about 2.3 seconds. the same screen was captured at 1280 px wide and at phone width (390 px, shown at 2x). worked examples on screen match the rules: for example 3 pipe metres, 2 taps and 1 inspection in the middle zone gives a $666.60 total and a $133.32 deposit. I am not claiming any business result. A demo cannot show that, and I would rather say so.",
    "shots": [
      {
        "src": "/case-studies/demo-ai-mvp-web-app-build-1-desktop-quote-builder.webp",
        "alt": "Desktop view of the quote builder demo: a service list on the left and a live quote with GST, callout and deposit on the right"
      },
      {
        "src": "/case-studies/demo-ai-mvp-web-app-build-2-phone-quote-builder.webp",
        "alt": "Phone view of the same quote builder with the outer zone and same-day fee switched on, showing a total of $845.02"
      },
      {
        "src": "/case-studies/demo-ai-mvp-web-app-build-3-test-run.webp",
        "alt": "Terminal output showing 10 of 10 tests passing for the quote calculation logic"
      }
    ],
    "wide": true,
    "note": "Demo project. I built this myself to show the kind of work I deliver. It is not a client job, and all the data is synthetic."
  },
  {
    "slug": "ai-receptionist-missed-call-follow-up",
    "label": "SYNTHETIC",
    "sector": "Demo project: AI receptionist / missed-call follow-up for trades and clinics",
    "title": "Missed-call text-back and revenue calculator for a trades business (demo project)",
    "teaser": "Demo project: a call-log driven text-back flow with generated replies and a booking link, plus a missed-call revenue calculator.",
    "cover": "/case-studies/demo-ai-receptionist-missed-call-follow-up-1-flow.webp",
    "coverAlt": "Missed-call text-back log for a fictional plumbing business showing caller, topic and the generated reply with a booking link",
    "facts": [
      [
        "71 of 200",
        "calls in a synthetic three-week log were missed, and each got a reply with the booking link"
      ],
      [
        "About $205,500 a year",
        "at risk, from example inputs I chose ($450 job, 40% close rate, 48 weeks): not industry statistics and not a forecast"
      ]
    ],
    "brief": "A tradie on a roof cannot pick up the phone, and most people who get voicemail ring the next business on the list. The brief I set myself: take a call log, find every missed call, write a short human reply that suits the time of day and the job, include a booking link, and show the owner what those missed calls cost.",
    "built": [
      "Two pieces. A Python script that reads a call log and writes a reply for each missed call. And a revenue calculator page, pre-filled from the log.",
      "The script reads a CSV of calls (time, caller name, suburb, topic, answered or missed). For each missed call it picks wording by topic. A burst pipe gets a \"turn off the mains\" line, a quote request asks for photos, everything else names the job. It then sets the callback promise by time of day: \"within the hour\" in work hours, \"7am\" after hours. Every reply ends with the booking link.",
      "To be plain about it, the replies come from templates and rules. There is no language model call in this demo. A live version can add one for free-text replies, and I would tell you if it did. The script writes a log of every reply for the owner to check before anything goes near a customer.",
      "The calculator takes calls per week, missed share, job value, close rate, weeks worked and the share you might win back by replying fast.",
      "What a client gets: Your real call log (or phone provider export) turned into replies in your voice.",
      "Wording per job type and per time of day, reviewed by you before it goes live.",
      "Your own booking link or calendar in every message.",
      "A calculator figure using your numbers, so the cost of missed calls is yours, not mine.",
      "A plain note on SMS consent and opt-out wording before anything goes live (not part of this demo)."
    ],
    "speed": "A flow like this demo, with your wording and link, is a few days. Connecting it to your phone system and sending live messages takes longer and needs your sign-off on consent and costs. I will quote that separately once I have seen your setup.",
    "cost": "No client money and no paid services were involved. The demo was built and run on my own machine, and no dollar figure per build is claimed. Anything that runs live for a client runs on the client's own accounts and keys, so their usage is never fronted by us.",
    "tested": "On a synthetic log of 200 calls over three weeks, the script found 71 missed calls and generated 71 replies, every one with the booking link. Generation took under a millisecond on my machine. That speed means little by itself. What counts is that every miss gets a reply while the owner is on the tools. Fed the log's own rates (about 67 calls a week, 35.5% missed) plus example numbers (a $450 job, 40% close rate, 48 weeks, 25% recovery), the calculator shows about $205,500 a year at risk. Those inputs are examples I chose, not industry statistics, and they are not a forecast for any real business. The page's arithmetic is simple multiplication and I re-ran it by hand: 67 x 35.5% x 40% x $450 x 48 weeks.",
    "shots": [
      {
        "src": "/case-studies/demo-ai-receptionist-missed-call-follow-up-1-flow.webp",
        "alt": "Missed-call text-back log for a fictional plumbing business showing caller, topic and the generated reply with a booking link"
      },
      {
        "src": "/case-studies/demo-ai-receptionist-missed-call-follow-up-2-calculator.webp",
        "alt": "Missed-call revenue calculator with six inputs and a result showing yearly revenue at risk on example numbers"
      }
    ],
    "wide": true,
    "note": "Demo project. Everything here is synthetic. The business, callers and phone numbers are invented, and the booking link is a placeholder that goes nowhere. No client work is shown and no message was sent."
  },
  {
    "slug": "crm-quote-follow-up-automation",
    "label": "SYNTHETIC",
    "sector": "Demo project: CRM and quote follow-up automation (HubSpot/GoHighLevel style)",
    "title": "Quote follow-up automation on a sample CRM (demo project)",
    "teaser": "Demo project: a script that drafts day 2, 5 and 9 quote follow-ups and updates deal stages across 200 synthetic CRM rows in about 20 ms.",
    "cover": "/case-studies/demo-crm-quote-follow-up-automation-1-2-results.webp",
    "coverAlt": "Summary cards showing 200 synthetic CRM rows, 167 quotes sent, 146 follow-ups drafted and 13 flagged stale",
    "facts": [
      [
        "146",
        "follow-ups drafted for 167 deals at Quote Sent: 45 at day 2, 45 at day 5 and 56 at day 9, run 4 December 2026"
      ],
      [
        "13",
        "deals flagged stale for review"
      ],
      [
        "About 20 ms",
        "for the whole run on 200 synthetic rows, on my machine"
      ]
    ],
    "brief": "Quote follow-up is easy to let slip in a small solar or trades business. The quote goes out, someone means to chase it, and a week later nobody did. The brief I set myself: take a CRM export where quotes have been sent, and automatically draft the day 2, day 5 and day 9 follow-ups, then move each deal to the right stage.",
    "built": [
      "A single Python script that reads a CRM CSV (the same columns you would export from HubSpot or GoHighLevel: deal, contact, email, service, quote value, stage, date quote sent). It writes three things: an updated CSV ready to re-import, a file of drafted emails, and a one-page summary.",
      "1. It reads every deal sitting at \"Quote Sent\" and works out how many days have passed since the quote went out. 2. Day 2 or later triggers a first check-in, day 5 a second note offering options, day 9 a polite last note that makes it easy to say \"later\". 3. Each deal remembers how many follow-ups it has had, so running the script twice never doubles up. 4. The deal stage moves to Follow-up 1, 2 or 3. If a deal has had all three and is 14 days or more old, it is flagged \"Stale - review\" for a person to look at. 5. Drafts only. Nothing is sent. A person approves each message before it leaves, which keeps the tone yours.",
      "The demo works on a CSV export. A live HubSpot, GoHighLevel, n8n or Make version would need its own connector and testing.",
      "What a client gets: The automation set up against your CRM, with your stages and wording.",
      "Follow-up templates written in your voice, with the day gaps you choose.",
      "Stage updates and a stale-deal list so nothing quietly drops.",
      "An approve-before-send step, so you stay in control.",
      "A short handover note so your team can adjust it later."
    ],
    "speed": "Timing for a real build on your CRM depends on the CRM and how many stages you run. Message me with your setup and I will give you a scoped estimate.",
    "cost": "No client money and no paid services were involved. The demo was built and run on my own machine, and no dollar figure per build is claimed. Anything that runs live for a client runs on the client's own accounts and keys, so their usage is never fronted by us.",
    "tested": "On the 200 synthetic rows, run date 4 December 2026:. 167 deals were at Quote Sent. 146 follow-ups were drafted: 45 at day 2, 45 at day 5 and 56 at day 9. 13 deals were flagged stale for review. The whole run took about 20 milliseconds on my machine. These are demo numbers on invented data. They show the pipeline works, not what it would win for a business.",
    "shots": [
      {
        "src": "/case-studies/demo-crm-quote-follow-up-automation-1-2-results.webp",
        "alt": "Summary cards showing 200 synthetic CRM rows, 167 quotes sent, 146 follow-ups drafted and 13 flagged stale"
      },
      {
        "src": "/case-studies/demo-crm-quote-follow-up-automation-2-1-before-after.webp",
        "alt": "Table of nine deals before and after the run, with stages moving from Quote Sent to Follow-up 1, 2, 3 or Stale"
      },
      {
        "src": "/case-studies/demo-crm-quote-follow-up-automation-3-3-drafts.webp",
        "alt": "Three example follow-up email drafts for day 2, day 5 and day 9"
      }
    ],
    "wide": true,
    "note": "Demo project. Everything below was built to show how I work. The CRM data is synthetic (200 invented deals with example.test email addresses, generated by a script). No client, no real customer data."
  },
  {
    "slug": "custom-mcp-server-for-claude",
    "label": "SYNTHETIC",
    "sector": "Demo project: Custom MCP server for Claude with tests",
    "title": "Demo project: a custom MCP server for Claude, with tests",
    "teaser": "Demo project: a three-tool MCP server over synthetic inventory data, with 10 passing tests and a recorded client session.",
    "cover": "/case-studies/demo-custom-mcp-server-for-claude-1-mcp-tool-calls.webp",
    "coverAlt": "Terminal capture of a scripted MCP client listing three tools and calling get_stock and reorder_report on the demo inventory server.",
    "facts": [
      [
        "10 of 10",
        "tests pass, in about 15 seconds on my machine"
      ],
      [
        "3",
        "tools listed and callable over a real MCP stdio connection"
      ],
      [
        "35 ms and 46 ms",
        "the second and third calls; the first took about 2.2 seconds because it includes server start-up"
      ],
      [
        "5 of 12",
        "products flagged for reorder on synthetic data, estimated at 2,035.72 in demo dollars"
      ]
    ],
    "brief": "The sample brief I gave myself: a small shop owner wants Claude to answer stock questions from their inventory without anyone pasting spreadsheets into a chat. It should look things up, check single items and say what needs reordering. It must not change anything.",
    "built": [
      "A Python MCP server with three read-only tools:",
      "`search_items`: find products by name or SKU text, optionally within one category.",
      "`get_stock`: stock level, price and a status of ok, low or out of stock for one SKU.",
      "`reorder_report`: everything at or below its reorder point, with a suggested order quantity and an estimated cost.",
      "There are 10 automated tests. They cover the happy paths, bad inputs (an unknown category, a limit of zero), the boundary where stock equals the reorder point, and a check that the data is never changed by any call.",
      "The business logic sits in one plain Python file with no MCP code in it. The server file is a thin wrapper that registers the three functions as tools, each with a clear name, a plain description and typed inputs. That split is deliberate: it keeps the logic easy to test and easy to point at your real database or API later. Bad input raises a clear error instead of a quiet wrong answer.",
      "I checked the server the way a real client uses it. A small script starts it over stdio, lists the tools and calls each one. The screenshots show that session and the test run. The session is a scripted MCP client, not the Claude app itself, so I have not claimed a Claude screenshot I did not take.",
      "What a client gets: A Python server, built to the tool list we agree.",
      "Read-only by default. Write actions only where you approve them.",
      "Tests for every tool and a written receipt of what was run.",
      "A setup guide for Claude Code and Claude Desktop."
    ],
    "speed": "For a real job, a starter server is about 2 days and a full build 3 to 5 days, depending on how many tools and how tidy the source system is. If you are not sure which package fits, message me before ordering.",
    "cost": "No client money and no paid services were involved. The demo was built and run on my own machine, and no dollar figure per build is claimed. Anything that runs live for a client runs on the client's own accounts and keys, so their usage is never fronted by us.",
    "tested": "10 of 10 tests pass (about 15 seconds on my machine). All 3 tools are listed and callable over a real MCP stdio connection. After the first call, which includes server start-up (about 2.2 seconds), the other two calls returned in 35 ms and 46 ms. On the synthetic data the report flags 5 of 12 products for reorder, with an estimated cost of 2,035.72 in demo dollars, based on a stated demo assumption about wholesale pricing. These are demo measurements on invented data. They say nothing about how a client's system would perform.",
    "shots": [
      {
        "src": "/case-studies/demo-custom-mcp-server-for-claude-1-mcp-tool-calls.webp",
        "alt": "Terminal capture of a scripted MCP client listing three tools and calling get_stock and reorder_report on the demo inventory server."
      },
      {
        "src": "/case-studies/demo-custom-mcp-server-for-claude-2-mcp-tests.webp",
        "alt": "Terminal capture of pytest output showing 10 of 10 tests passing for the demo inventory MCP server."
      },
      {
        "src": "/case-studies/demo-custom-mcp-server-for-claude-3-mcp-server-code.webp",
        "alt": "The server.py source file: three read-only tools registered in a single short Python file."
      }
    ],
    "wide": true,
    "note": "Demo project. This was built to show how I work, not for a client. The data is synthetic: twelve invented products for a made-up coffee and tea shop. Nothing here is a real business or a real customer."
  },
  {
    "slug": "dealership-command-centre-dashboard",
    "label": "SYNTHETIC",
    "sector": "Demo project: Business operations dashboard (inventory, alerts, reports, assistant)",
    "title": "Demo project: Trades jobs board with alerts and a weekly report",
    "teaser": "Demo project: an operations dashboard for a trades business, with live alerts, a weekly report and a plain-English assistant, on synthetic data.",
    "cover": "/case-studies/demo-dealership-command-centre-dashboard-1-trades-board-dashboard.webp",
    "coverAlt": "Dark dashboard titled Trades Ops Board with four headline figures, bar charts of completed value by trade and jobs by status, an alerts panel and an assistant panel. A banner reads Demo project, synthetic data.",
    "facts": [
      [
        "1,200",
        "synthetic jobs processed and both pages generated in 0.27 seconds"
      ],
      [
        "5",
        "alerts raised, including 314 overdue jobs and 146 invoices unpaid beyond 14 days"
      ],
      [
        "3 of 3",
        "sample assistant questions answered in agreement with the alert figures on the same page"
      ]
    ],
    "brief": "I set myself a brief for a small trades business: plumbing, electrical, HVAC, roofing and carpentry crews. The owner wants to open one page on Monday morning and know what is late, what is unpaid, what is running out and what to do first.",
    "built": [
      "A jobs board of 1,200 synthetic jobs across five trades and four crews.",
      "Four headline figures: jobs on the board, paid to date, open pipeline and live alerts.",
      "An alerts panel with high and medium priority, each showing the dollars at stake.",
      "A one page weekly report with overdue work by crew, stock levels and a numbered action list.",
      "A small assistant panel that answers plain questions such as \"How many jobs are overdue?\" straight from the data.",
      "A single Python script generates the jobs, then applies simple, readable rules. An open job past its due date is overdue. An invoice more than 14 days past due is flagged. Stock at or under its reorder level raises a low stock alert. The same numbers feed the dashboard, the report and the assistant, so they never disagree. The output is static HTML, so it opens anywhere and nothing leaves the machine. I captured the screenshots with a headless browser from the finished pages.",
      "The assistant in this demo is rule based: it matches the question to a rule and reads the answer from the data. It is not a language model, and I say so because it matters when you choose what to buy.",
      "What a client gets: I would swap in your real jobs, invoices and stock export, and agree the alert rules with you so they match how you actually run things. You get a dashboard, a weekly report, and an assistant limited to questions your data can answer. You also get the source, so it is yours."
    ],
    "speed": "Timing depends on how clean your export is, and I will give you an estimate once I have seen a sample. I will tell you plainly what I find in the data before I build anything on it.",
    "cost": "No client money and no paid services were involved. The demo was built and run on my own machine, and no dollar figure per build is claimed. Anything that runs live for a client runs on the client's own accounts and keys, so their usage is never fronted by us.",
    "tested": "I ran the build and recorded the output:. 1,200 jobs processed and both pages generated in 0.27 seconds. 5 alerts raised, including 314 overdue jobs and 146 invoices unpaid beyond 14 days. The assistant's three sample questions returned answers that match the alert figures on the same page (314 overdue jobs, 146 unpaid invoices, the two low stock lines). These figures describe synthetic data. They are not results from a real business.",
    "shots": [
      {
        "src": "/case-studies/demo-dealership-command-centre-dashboard-1-trades-board-dashboard.webp",
        "alt": "Dark dashboard titled Trades Ops Board with four headline figures, bar charts of completed value by trade and jobs by status, an alerts panel and an assistant panel. A banner reads Demo project, synthetic data."
      },
      {
        "src": "/case-studies/demo-dealership-command-centre-dashboard-2-trades-board-alerts.webp",
        "alt": "Close view of the alerts panel: two high alerts for overdue jobs and old unpaid invoices, and three medium alerts for low stock and jobs waiting on parts."
      },
      {
        "src": "/case-studies/demo-dealership-command-centre-dashboard-3-trades-board-weekly-report.webp",
        "alt": "One page weekly report with overdue jobs by crew, stock levels and a numbered list of actions for Monday, marked as a demo project on synthetic data."
      }
    ],
    "wide": true,
    "note": "Demo project. I built this to show what I deliver for operations dashboards. It is not a client job. Every job, crew, suburb and stock line is synthetic, generated by a script with a fixed random seed. No real business or private data is in it."
  },
  {
    "slug": "email-authentication-spf-dkim-dmarc-setup",
    "label": "SYNTHETIC",
    "sector": "Demo project: SPF, DKIM and DMARC email authentication setup and deliverability check",
    "title": "Email authentication setup and deliverability audit (demo project)",
    "teaser": "Demo project: a passive audit of a synthetic domain, corrected SPF, DKIM and DMARC records, and a before and after report.",
    "cover": "/case-studies/demo-email-authentication-spf-dkim-dmarc-setup-1-shot-1-before.webp",
    "coverAlt": "Audit report for a synthetic demo domain showing 4 fails, 1 warning and 0 passes, with SPF at 11 of 10 lookups",
    "facts": [
      [
        "4 fails to 0",
        "audit before and after the corrected records: 4 fails, 1 warning and 0 passes became 0 fails, 1 warning and 4 passes"
      ],
      [
        "11 to 4",
        "SPF lookups, against a limit of 10"
      ],
      [
        "1",
        "warning left on purpose: SPF still ends in a soft fail while DMARC reports are collected"
      ]
    ],
    "brief": "A small trade business reports that invoices land in spam and customers sometimes get odd mail that looks like it came from them. The job: check the domain's email authentication from public records only, fix what is broken, and show the owner clearly what changed.",
    "built": [
      "A small audit script that reads a zone (here a synthetic one, standing in for the public DNS answers you would get passively) and checks five things: a single SPF record, the SPF lookup limit, the SPF ending, a DKIM selector and a DMARC record. It outputs a before and after report as plain pass, warn or fail lines, plus the exact records to publish. The DMARC record comes from the same generator logic that powers the DMARC tool on titanos.tech, so the tags follow RFC 7489.",
      "1. Read the published TXT records for the domain, the DMARC host and the DKIM selector. Passive only: nothing is probed, nothing is sent. 2. Count SPF DNS lookups, with each include's nested lookups taken from a fixed table in the demo data, against the limit of 10 in RFC 7208. 3. Flag duplicate SPF records, a missing DKIM key and a missing DMARC record. 4. Build corrected records: one merged SPF record that drops the senders the demo assumes are unused, a DKIM TXT record (the public key comes from your mail provider, so it is a placeholder in the demo), and a DMARC record that starts at monitor only (p=none) with a report mailbox. 5. Re-run the same audit on the corrected zone and put both results side by side.",
      "What a client gets: A plain-English report of what was wrong and why it hurts delivery.",
      "The exact records to paste into your DNS, with the host name for each.",
      "A staged DMARC plan: monitor, then quarantine, then reject, moving up only when the reports show your real senders pass.",
      "Nothing replaced and nothing touched: your IT person or host stays in charge of DNS, and I only use public records."
    ],
    "speed": "For a single domain with a few sending services, the audit and corrected records are quick to produce once I have the domain name and the list of services that send mail. Tightening the DMARC policy takes a few weeks of reports, because it should wait for real data.",
    "cost": "No client money and no paid services were involved. The demo was built and run on my own machine, and no dollar figure per build is claimed. Anything that runs live for a client runs on the client's own accounts and keys, so their usage is never fronted by us.",
    "tested": "On the synthetic zone, the before audit returned 4 fails, 1 warning and 0 passes. The SPF setup had two separate records (receivers ignore both when that happens) and 11 lookups against a limit of 10. There was no DKIM key and no DMARC record. After the corrected records, the same audit returned 0 fails, 1 warning and 4 passes, with SPF down to 4 lookups. The remaining warning is deliberate: SPF still ends in a soft fail while DMARC reports are collected. The audit itself ran in under a millisecond on this small zone. These figures come from a synthetic example, not a real client.",
    "shots": [
      {
        "src": "/case-studies/demo-email-authentication-spf-dkim-dmarc-setup-1-shot-1-before.webp",
        "alt": "Audit report for a synthetic demo domain showing 4 fails, 1 warning and 0 passes, with SPF at 11 of 10 lookups"
      },
      {
        "src": "/case-studies/demo-email-authentication-spf-dkim-dmarc-setup-2-shot-2-after.webp",
        "alt": "The same audit after fixes showing 0 fails, 1 warning and 4 passes, with SPF at 4 of 10 lookups"
      },
      {
        "src": "/case-studies/demo-email-authentication-spf-dkim-dmarc-setup-3-shot-3-records.webp",
        "alt": "The three corrected DNS TXT records for SPF, DKIM and DMARC ready to publish"
      }
    ],
    "wide": true,
    "note": "Demo project. This is a worked example on a synthetic domain (demo-plumbing.example, a reserved name that cannot belong to anyone). There is no client, no real mail and no real business behind it. The data is synthetic."
  },
  {
    "slug": "multi-agent-ai-command-centre",
    "label": "SYNTHETIC",
    "sector": "Demo project: Multi-agent AI command centre (Claude Agent SDK style)",
    "title": "Demo project: a three-agent command centre with a human approval gate",
    "teaser": "Demo project: research, draft and review agents on one task, a full run log, and a human approval gate. Synthetic data, measured run.",
    "cover": "/case-studies/demo-multi-agent-ai-command-centre-1-dashboard.webp",
    "coverAlt": "Dashboard showing three agents, two review rounds, ten logged events and an approved human gate on a synthetic delivery-delay message",
    "facts": [
      [
        "34.6 ms",
        "three agents and 10 logged events end to end, one run on my machine"
      ],
      [
        "Draft 1 rejected",
        "it contained the word guarantee, an unsupported promise; draft 2 passed"
      ],
      [
        "5 of 6",
        "facts kept by research; the irrelevant roster note was dropped"
      ]
    ],
    "brief": "The brief I set myself is the kind I see on multi-agent job posts: three agents that cooperate on one task, a record of everything they did, and a person who must approve before anything goes out. The sample task is a short customer update about a delayed delivery. The six order notes it draws on are invented, so no real customer data is involved.",
    "built": [
      "A small Python orchestrator with three agents and a gate.",
      "Research agent: picks the relevant facts from the notes and drops the rest.",
      "Draft agent: writes the message using only those facts.",
      "Review agent: checks the draft against written rules and sends it back if it fails.",
      "Human gate: nothing is released until a recorded approve or reject decision exists.",
      "Every step writes a timestamped line to a run log, and a dashboard reads that log. I also wrote a test file for the agents.",
      "The orchestrator passes a brief from research to draft, then runs review. If review rejects, the orchestrator routes the draft back with the reasons, capped at three revisions so it cannot loop forever. Review rules in this demo are banned words, dashes, a length limit, and a check that every number in the draft appears in the research facts. That last rule is what stops an agent inventing a figure.",
      "The agents here are plain deterministic functions, so the run is repeatable and costs nothing. The structure is the part that carries over: in a live build each function body becomes a model call through the Claude Agent SDK or LangGraph, while the routing, log and gate stay the same. I have not run this demo against a live model, so I am not claiming any model quality results.",
      "What a client gets: A working pattern for your own task, not a slide: the agents, the rules your reviewer enforces, a log you can audit line by line, and an approval step that stays in human hands. I wire it to your tools and your model account, so running costs sit on your own key. You get the source, a short run-book, and the dashboard."
    ],
    "speed": "I will confirm a firm delivery date for a first version, three agents on one of your tasks with log and gate, once I have seen your task and where the data lives.",
    "cost": "No client money and no paid services were involved. The demo was built and run on my own machine, and no dollar figure per build is claimed. Anything that runs live for a client runs on the client's own accounts and keys, so their usage is never fronted by us.",
    "tested": "One run, measured on my machine:. 3 agents, 10 logged events, 34.6 ms end to end (most of that is the gate polling for the decision file). Draft v1 was rejected because it contained the word \"guarantee\", an unsupported promise. Draft v2 passed. 5 of 6 facts kept by research; the irrelevant roster note was dropped. The decision shown is a scripted approve, written to a file for the demo. A real person is not clicking in these screenshots. The agent tests pass.",
    "shots": [
      {
        "src": "/case-studies/demo-multi-agent-ai-command-centre-1-dashboard.webp",
        "alt": "Dashboard showing three agents, two review rounds, ten logged events and an approved human gate on a synthetic delivery-delay message"
      },
      {
        "src": "/case-studies/demo-multi-agent-ai-command-centre-2-trace.webp",
        "alt": "Run trace table listing each agent action with timestamp in milliseconds, status and detail"
      },
      {
        "src": "/case-studies/demo-multi-agent-ai-command-centre-3-review-loop.webp",
        "alt": "Side by side view of draft version 1 rejected for a banned word and draft version 2 passing review"
      }
    ],
    "wide": true,
    "note": "Demo project. This is a build I made to show how I work, on synthetic data. It is not a client job."
  },
  {
    "slug": "n8n-ai-automation-workflow-monitored",
    "label": "SYNTHETIC",
    "sector": "Demo project: Tested n8n/Make AI automation workflow with monitoring",
    "title": "Demo project: a lead-intake workflow that tells you when it breaks",
    "teaser": "Demo project: n8n lead-intake to CRM and sheet, with retries, a failure alert and a repeatable test run on 40 synthetic leads.",
    "cover": "/case-studies/demo-n8n-ai-automation-workflow-monitored-1-workflow-canvas.webp",
    "coverAlt": "Workflow canvas showing webhook, validation, CRM create with retry, sheet append, dead-letter row and a Slack alert, plus a separate crash alert path",
    "facts": [
      [
        "35 of 40",
        "synthetic leads saved to the CRM and sheet; 4 rejected by validation and 1 dead-lettered after three tries, which triggered the alert"
      ],
      [
        "5 of 6",
        "leads that needed retries recovered, with 8 retry attempts in total"
      ],
      [
        "0.85 s",
        "for the whole run, with 162 log entries, against a mock CRM; not run inside a live n8n instance"
      ]
    ],
    "brief": "The kind of request I see on Fiverr and Upwork: new web form enquiries should land in the CRM and a sheet, and I want to know if something fails. The real problem is the day the CRM times out or a lead arrives with no email, and nobody notices for a week.",
    "built": [
      "An n8n workflow with ten nodes, exported as importable JSON:",
      "A webhook that receives each new lead",
      "A validation step that trims, lowercases and checks name and email (the duplicate check in the test run lives in the test runner, not in the workflow JSON)",
      "A branch that sends bad leads to a \"Rejected\" sheet instead of the CRM",
      "A CRM create step set to retry three times with a wait between tries",
      "A sheet append for every lead that saved",
      "An error path that writes a failed lead to a \"Failed\" sheet and posts a Slack alert",
      "A separate error trigger that emails the owner if the workflow itself crashes",
      "Good leads go to the CRM. On a temporary error the step waits and tries again. If it still fails on the third try, that one lead goes to the Failed sheet and an alert says which lead and why. The rest of the batch carries on.",
      "I also wrote a test runner that replays the same node logic against a mock CRM that fails on purpose: four leads get a temporary 503, one gets two 429 replies before succeeding, and one lead is always rejected with a 500. The run is repeatable, so you can run it again after any change.",
      "What a client gets: The workflow, built around your forms, CRM, sheets and alert channel",
      "Retry and error handling, so one bad record does not stop the run",
      "Alerts by Slack or email when something fails",
      "A test run on sample data and a written receipt of what was tested",
      "Hand-over notes so you or your team can change it later",
      "This demo workflow has no AI step in it. On a real job, AI steps (sorting, summarising, drafting replies) can be added with Claude, GPT or Gemini. I use AI-assisted tools in my work."
    ],
    "speed": "A single workflow like this one is usually about a day of work. Larger builds with several systems take longer, and I confirm the timeline before starting. Kyle",
    "cost": "No client money and no paid services were involved. The demo was built and run on my own machine, and no dollar figure per build is claimed. Anything that runs live for a client runs on the client's own accounts and keys, so their usage is never fronted by us.",
    "tested": "One run of 40 synthetic leads, measured on my machine against the mock CRM:. 35 saved to the CRM and the sheet. 4 rejected by validation (missing name, bad email, missing email, duplicate). 6 leads needed retries: 5 recovered, 1 did not; 8 retry attempts in total. 1 lead failed after three tries, was dead-lettered and triggered the alert. 0.85 seconds for the whole run, with 162 log entries. Those figures are from the mock setup. A live CRM will have its own speed and error pattern. One honest limit: in this demo the node logic ran in the test runner (which uses shorter waits between tries than the 2 seconds set in the workflow, and also sends the alert by email and Slack), and the canvas image is redrawn from the workflow JSON. I did not run it inside a live n8n instance, so on a real job I would import it into your n8n, connect your credentials and repeat the test there before handing over.",
    "shots": [
      {
        "src": "/case-studies/demo-n8n-ai-automation-workflow-monitored-1-workflow-canvas.webp",
        "alt": "Workflow canvas showing webhook, validation, CRM create with retry, sheet append, dead-letter row and a Slack alert, plus a separate crash alert path"
      },
      {
        "src": "/case-studies/demo-n8n-ai-automation-workflow-monitored-2-execution-log.webp",
        "alt": "Execution log table showing retries, rejected leads and one lead that failed after three tries and was dead-lettered"
      },
      {
        "src": "/case-studies/demo-n8n-ai-automation-workflow-monitored-3-failure-alert.webp",
        "alt": "Failure alert message for one lead and the run summary: 40 received, 35 saved, 4 rejected, 1 dead-lettered"
      }
    ],
    "wide": true,
    "note": "Demo project. This is a build I made to show how I work. It is not a client job. Every lead in it is synthetic (invented names, example.com emails) and the CRM is a mock server on my own machine."
  },
  {
    "slug": "product-assistant-for-manufacturer",
    "label": "SYNTHETIC",
    "sector": "Demo project: Chatbot development: product Q&A assistant",
    "title": "Product Q&A assistant over a technical catalogue (demo project)",
    "teaser": "Demo project: an assistant that answers from product datasheets, cites its sources and refuses anything outside them. Synthetic data.",
    "cover": "/case-studies/demo-product-assistant-for-manufacturer-1-product-assistant-chat-answers.webp",
    "coverAlt": "Chat window where the assistant answers three datasheet questions, each with a source chip naming the product and section.",
    "facts": [
      [
        "22 of 24",
        "in-scope questions answered correctly, with 24 of 24 citing the right product; a tuned test set, so not a fair test"
      ],
      [
        "12 of 12",
        "out-of-scope questions refused"
      ],
      [
        "9 of 10",
        "on 10 new questions run once without tuning, with 4 of 4 new out-of-scope questions refused; the one miss was a wording mismatch"
      ]
    ],
    "brief": "A manufacturer with a technical catalogue wants customers and sales staff to ask plain questions (\"what is the pot life of this mortar?\") and get the right number fast. The rules: answer only from the datasheets, show where the answer came from, and say no to anything else, including prices and quotes.",
    "built": [
      "A small question and answer assistant over eight synthetic datasheets for a fictional building products company, split into 48 sections. It returns the matching sentence, a source chip naming the product and section, and a polite refusal when the datasheets do not cover the question. I also wrote a test set and a simple chat page to show it working.",
      "Each datasheet is cut into sections (technical data, application, curing, storage, safety). A question is matched against those sections with a standard keyword ranking method, and a product code in the question limits the search to that product. The assistant returns the best sentences from the winning section, not a freshly written paragraph, so it cannot invent a figure. If the question has no good match, names a product that does not exist, or asks for something the sheets never hold (price, delivery, warranty), it refuses.",
      "For a live client job I would add a language model on top for wording and follow-up questions, with the same source and refusal rules. This demo runs without one, which is why it is fast and why every answer is checkable.",
      "What a client gets: An assistant limited to your documents, with a source on every answer.",
      "Refusals that point people to your team instead of guessing.",
      "A test set and scores from your own questions, plus the code and a short handover note.",
      "Your data stays where you choose. Nothing is sent anywhere without your sign off."
    ],
    "speed": "A first working version on your real datasheets is usually a few days, depending on how clean the documents are. Tell me the catalogue and the ten questions your team gets most, and I will tell you what is realistic.",
    "cost": "No client money and no paid services were involved. The demo was built and run on my own machine, and no dollar figure per build is claimed. Anything that runs live for a client runs on the client's own accounts and keys, so their usage is never fronted by us.",
    "tested": "I wrote 24 in-scope questions and 12 out-of-scope ones, ran them, and tuned the assistant until it did well on them. The scores below are therefore tuned, not a fair test. 22 of 24 in-scope questions answered correctly, and 24 of 24 cited the right product. 12 of 12 out-of-scope questions refused. Average time was about 1.5 ms per question on a laptop. Then I wrote 10 new in-scope and 4 new out-of-scope questions and ran them once without tuning. It answered 9 of 10 and refused 4 of 4. The one miss was a wording mismatch (\"packs\" against \"pails\"). That gap is why a client build gets a test set from your real support questions.",
    "shots": [
      {
        "src": "/case-studies/demo-product-assistant-for-manufacturer-1-product-assistant-chat-answers.webp",
        "alt": "Chat window where the assistant answers three datasheet questions, each with a source chip naming the product and section."
      },
      {
        "src": "/case-studies/demo-product-assistant-for-manufacturer-2-product-assistant-chat-refusals.webp",
        "alt": "Chat window showing one grounded answer and three refusals, for a quote request, a weather question and an unknown product code."
      },
      {
        "src": "/case-studies/demo-product-assistant-for-manufacturer-3-product-assistant-eval.webp",
        "alt": "Results panel with four measured figures from the demo test run, above an excerpt of the synthetic datasheet it answers from."
      }
    ],
    "wide": true,
    "note": "Demo project. This was built to show what I can deliver. It is not a client job. The manufacturer, products and every figure in the datasheets are invented, so nobody's private data is involved."
  },
  {
    "slug": "python-stock-scanner",
    "label": "SYNTHETIC",
    "sector": "Demo project: Python stock/market scanner with backtest report",
    "title": "Python market scanner with a tested backtest report",
    "teaser": "Demo project: a Python scanner with filters, ranking, charts and a tested backtest, run on synthetic data. Educational, not advice.",
    "cover": "/case-studies/demo-python-stock-scanner-1-scanner-ranked.webp",
    "coverAlt": "Table of scanner results ranked by three-month momentum, with RSI, backtest return, buy and hold return, drawdown and Sharpe columns, labelled Demo project and Synthetic data",
    "facts": [
      [
        "0.69 s",
        "to scan, filter, rank and backtest 60 synthetic symbols over 500 days each"
      ],
      [
        "9 of 30",
        "symbols that passed the filters beat buy and hold; average strategy return +29.0% against +49.5% for buy and hold"
      ],
      [
        "6",
        "tests pass, including one that catches lookahead bias"
      ]
    ],
    "brief": "A typical scanner job: scan a list of stocks, filter them on a few rules, rank what passes, chart it and prove the numbers with a backtest. The report has to be educational only, with no advice, and the code has to be something the client can rerun and trust.",
    "built": [
      "A single Python module using only numpy for the maths. It generates 60 synthetic symbols with 500 trading days of open, high, low, close and volume, applies four filters, ranks the survivors by three-month momentum, runs a moving-average backtest on each, and writes a ranked table, a price chart and a summary page. Every page carries a \"Demo project, synthetic data, not financial advice\" label.",
      "The filters are a minimum price, a minimum 20-day average volume, RSI(14) at or below 75, and the 20-day average above the 50-day. The backtest is long when the 20-day average sits above the 50-day. The signal is lagged one day so it never uses tomorrow's price, and each position change costs 0.05%. I wrote six tests, including one that changes prices after day 250 and checks that earlier results do not move. That test catches lookahead bias, a common way a backtest flatters itself. The reports are plain HTML with inline charts, so they open anywhere and I screenshot them with a headless browser for the images above.",
      "What a client gets: The Python source and tests, with a short note on how to rerun it.",
      "Your own filters, ranking rule and data source swapped in. I would use licensed or public data you have the right to use.",
      "Charts and a report in the format you want, with an honest read on what the backtest does and does not show.",
      "A clear educational disclaimer on every page, because it is not financial advice."
    ],
    "speed": "A scanner like this demo, on your data and rules, usually takes a few days. A first working version with the ranked table comes early, so you can change the filters before I polish the report.",
    "cost": "No client money and no paid services were involved. The demo was built and run on my own machine, and no dollar figure per build is claimed. Anything that runs live for a client runs on the client's own accounts and keys, so their usage is never fronted by us.",
    "tested": "Measured in this demo only, on synthetic data:. 60 symbols by 500 days scanned, filtered, ranked and backtested in 0.69 seconds. 30 of 60 symbols passed the filters. Only 9 of those 30 beat buy and hold. The average strategy return was +29.0% against +49.5% for buy and hold. All 6 tests pass. I left that last result in on purpose. A simple trend rule often trails buy and hold, and a report that hides it is not worth much. The synthetic prices say nothing about real markets, and I make no claim about future returns.",
    "shots": [
      {
        "src": "/case-studies/demo-python-stock-scanner-1-scanner-ranked.webp",
        "alt": "Table of scanner results ranked by three-month momentum, with RSI, backtest return, buy and hold return, drawdown and Sharpe columns, labelled Demo project and Synthetic data"
      },
      {
        "src": "/case-studies/demo-python-stock-scanner-2-scanner-chart.webp",
        "alt": "Two charts for one synthetic symbol: close price with 20 and 50 day moving averages, and the strategy equity curve against buy and hold"
      },
      {
        "src": "/case-studies/demo-python-stock-scanner-3-scanner-summary.webp",
        "alt": "Backtest report summary showing symbols scanned, how many passed filters and how many beat buy and hold"
      }
    ],
    "wide": true,
    "note": "Demo project. I built this to show how I work on scanner jobs. There is no client, and the data is synthetic."
  },
  {
    "slug": "rag-chatbot-over-documents",
    "label": "SYNTHETIC",
    "sector": "Demo project: RAG chatbot over documents with citations",
    "title": "Demo project: document Q&A with cited sources",
    "teaser": "Demo project: ask questions of 5 sample PDFs and get answers with the exact cited passage, plus a 20 question accuracy table.",
    "cover": "/case-studies/demo-rag-chatbot-over-documents-1-rag-answers-with-citations.webp",
    "coverAlt": "Question and answer screen showing three answers, each with a numbered citation and the exact quoted passage from a sample PDF",
    "facts": [
      [
        "16 of 16",
        "answerable questions cited the right document with the expected figure in the answer"
      ],
      [
        "4 of 4",
        "out-of-scope questions refused; two of them set the refusal floor, so the other two are the fairer check"
      ],
      [
        "0.5 ms",
        "median search time per question, search only, over 25 sections"
      ]
    ],
    "brief": "A common request: \"we have a pile of PDFs, policies, handbooks, manuals. We want staff to ask questions and get an answer they can trust.\" Trust is the hard part. An answer with no source is a guess, so the brief I set myself was simple: every answer shows where it came from, and when the documents are silent, the bot says so.",
    "built": [
      "A small question and answer tool over five sample PDFs (15 pages in total). The documents are invented for a fictional company called Harbourlight Co-op: a leave policy, an IT security standard, an expenses and travel policy, a returns and warranty guide, and an onboarding handbook. No real organisation's data was used.",
      "You type a question. You get a short answer, a numbered citation, and the exact passage from the PDF with the document name and page number. There is also an evaluation page that shows how the tool scored on a fixed set of test questions.",
      "1. The PDFs are read page by page and split into sections, 25 in total, each keeping its heading, document and page number. 2. Search blends two simple methods, BM25 keyword scoring and TF-IDF cosine similarity, and merges their rankings. It runs in plain Python with numpy. 3. The answer is the sentence from the best section that matches the question most closely. It is extracted, not written by a language model, so it cannot invent a figure. 4. If the best match scores below a set floor, the tool replies \"I could not find this in the uploaded documents\" instead of guessing.",
      "For a larger client library I would swap the search for FAISS embeddings and add a language model to phrase longer answers. The citation and refusal behaviour stays the same. I did not use FAISS or Streamlit in this demo, and I would not claim otherwise.",
      "What a client gets: A working Q&A tool over your own PDFs, with page-level citations.",
      "A test table built from your real questions, so you can see accuracy before you rely on it.",
      "A plain refusal when the answer is not in your documents.",
      "The source code and a short guide for adding new documents.",
      "Your documents stay on your machine unless you choose otherwise."
    ],
    "speed": "A tool like this over a small document set is a few days of work. A larger library, scanned PDFs or a language model for longer answers takes longer, and I will quote that separately after seeing a sample of your files.",
    "cost": "No client money and no paid services were involved. The demo was built and run on my own machine, and no dollar figure per build is claimed. Anything that runs live for a client runs on the client's own accounts and keys, so their usage is never fronted by us.",
    "tested": "I wrote 20 test questions: 16 the documents can answer and 4 they cannot. 16 of 16 answerable questions cited the right document, and the answer contained the expected figure. 4 of 4 out-of-scope questions were refused. Median search time was 0.5 ms per question on the machine I built it on (search only, 25 sections). Two caveats, because they matter. I wrote the questions myself, so this is a small, friendly test. And I set the refusal floor using two of the out-of-scope questions, so the other two are the fairer check. On real client documents I would build the test set with you and report the results the same way, including the misses.",
    "shots": [
      {
        "src": "/case-studies/demo-rag-chatbot-over-documents-1-rag-answers-with-citations.webp",
        "alt": "Question and answer screen showing three answers, each with a numbered citation and the exact quoted passage from a sample PDF"
      },
      {
        "src": "/case-studies/demo-rag-chatbot-over-documents-2-rag-refuses-out-of-scope.webp",
        "alt": "Screen showing a correct cited answer followed by a polite refusal when the question is not covered by the documents"
      },
      {
        "src": "/case-studies/demo-rag-chatbot-over-documents-3-rag-eval-table.webp",
        "alt": "Evaluation table of 20 test questions showing the cited source and pass results, with 16 of 16 right sources and 4 of 4 refusals"
      },
      {
        "src": "/case-studies/demo-rag-chatbot-over-documents-4-rag-source-pdf-page.webp",
        "alt": "A page of one synthetic sample PDF, the Expenses and Travel Policy, which the chatbot searches and cites"
      }
    ],
    "wide": true,
    "note": "Demo project. Built to show what I deliver. It is not client work, and every document in it is synthetic."
  },
  {
    "slug": "short-form-video-editing-captions",
    "label": "SYNTHETIC",
    "sector": "Demo project: Short-form and B2B video editing with accurate captions",
    "title": "Short-form vertical edit with burned-in captions (demo project)",
    "teaser": "Demo project: a 34 second vertical clip on synthetic footage, with burned-in captions, 9 shots, branding and an SRT file.",
    "cover": "/case-studies/demo-short-form-video-editing-captions-1-before-after.webp",
    "coverAlt": "Two vertical video frames side by side, raw footage on the left and the same frame with large yellow and white captions on the right",
    "facts": [
      [
        "34.0 s",
        "vertical clip with 9 shots, an average shot of 3.8 seconds"
      ],
      [
        "47 words",
        "across 9 caption lines, fastest reading pace 1.8 words a second"
      ],
      [
        "4.2 MB",
        "mp4, with a poster frame and an SRT file"
      ]
    ],
    "brief": "I set myself the kind of job a small business sends me: a 30 to 45 second vertical clip for Reels, Shorts or TikTok, with captions burned in, tight pacing and a simple brand treatment. The sound is off for most people watching, so the captions have to carry the message.",
    "built": [
      "A 34 second, 1080 by 1920 clip with 9 shots and 8 hard cuts. The shots walk through three ideas (\"hook in the first second\", \"captions people can read\", \"one clear next step\"). It has a brand tag top left, a handle lower third, a progress bar, and word by word caption highlighting. I also exported the captions as a separate SRT file, because most clients want one for upload to the platforms.",
      "I draw the shots as frames in Python and pipe them into ffmpeg to encode. Captions are written as an ASS subtitle file with a per-word highlight, then burned in with ffmpeg's libass filter. Each caption holds two lines at most and sits well above the lower third, to keep it clear of the handle tag (I have not tested it inside each app's own buttons). Timing comes from my script, because this demo has no spoken audio: it carries a quiet synthetic tone bed only. On a real job I would time captions to the actual voice and check every line by ear.",
      "What a client gets: The finished vertical mp4, plus a poster frame.",
      "An SRT file for the platforms, and the captions spelled the way your business spells its own terms.",
      "Your branding applied simply: name tag, handle, colours.",
      "One round of changes included, with a short note on what I changed."
    ],
    "speed": "For a clip like this from your own footage, I aim for a first cut in one to two working days, depending on length and how much footage there is. I confirm the date before I start. If you have a clip you would like cut, send it over and tell me where it will be posted.",
    "cost": "No client money and no paid services were involved. The demo was built and run on my own machine, and no dollar figure per build is claimed. Anything that runs live for a client runs on the client's own accounts and keys, so their usage is never fronted by us.",
    "tested": "Length: 34.0 seconds, 9 shots, an average shot of 3.8 seconds. Captions: 47 words across 9 caption lines, with a fastest reading pace of 1.8 words a second. Output: mp4 about 4.2 MB, poster frame, SRT file. Building and rendering the sample took a few minutes on one laptop. That is a build time, not a promise about client turnaround. I checked sample frames by eye after rendering. On a real job I check every caption line before delivery.",
    "shots": [
      {
        "src": "/case-studies/demo-short-form-video-editing-captions-1-before-after.webp",
        "alt": "Two vertical video frames side by side, raw footage on the left and the same frame with large yellow and white captions on the right"
      },
      {
        "src": "/case-studies/demo-short-form-video-editing-captions-2-frame-captions-2.webp",
        "alt": "A single vertical frame with a two line caption, the second line highlighted in yellow as the words are spoken, above a demo branding tag"
      },
      {
        "src": "/case-studies/demo-short-form-video-editing-captions-3-storyboard.webp",
        "alt": "Four vertical frames from the clip showing different background colours and motion shapes, each cut a few seconds apart"
      },
      {
        "src": "/case-studies/demo-short-form-video-editing-captions-4-poster.webp",
        "alt": "Poster frame of the clip with a demo brand tag at top left and a progress bar along the bottom edge"
      }
    ],
    "wide": true,
    "note": "Demo project. This is a sample I built to show how I work. It is not client work. The footage is synthetic: I generated the moving backgrounds myself in code, so there are no licensing questions and no real brand logos. \"Demo Brand Co\" is an invented name."
  },
  {
    "slug": "software-qa-test-automation",
    "label": "SYNTHETIC",
    "sector": "Demo project: QA testing and test automation for a web app",
    "title": "Playwright test suite for a web app: 12 automated tests, 5 bugs caught",
    "teaser": "Demo project: a Playwright suite on a synthetic shop app. 6 failing tests flagged 5 seeded bugs, then all 12 passed on the fixed build.",
    "cover": "/case-studies/demo-software-qa-test-automation-1-test-results-failing-vs-passing.webp",
    "coverAlt": "Two columns of test results for the same 12 Playwright tests: 6 failing on the buggy build, 12 passing on the fixed build",
    "facts": [
      [
        "6 of 12",
        "tests failed on the buggy build, mapping to 5 bugs; all 12 passed on the fixed build"
      ],
      [
        "$20.00 to $27.00",
        "two $15 items with code SAVE10: buggy build against fixed build"
      ],
      [
        "17.7 s",
        "full run on the fixed build, on my machine"
      ]
    ],
    "brief": "A typical QA job: \"our checkout feels off, find what is broken, and give us tests so it stays fixed.\" I set myself that brief on a sample shop with a search box, a cart, a discount code and a checkout form. I seeded five realistic defects, the kind that slip through when nobody tests the unglamorous paths.",
    "built": [
      "A zero-dependency Node app with two builds: one with the five bugs, one fixed.",
      "A Playwright test suite of 12 automated tests covering search, cart, discount, removal, checkout and an empty cart.",
      "A written bug report with severity and exact repro steps for each defect.",
      "A one-command runner that tests the buggy build first, then the fixed one.",
      "Each test drives a real headless Chromium browser the way a customer would: type, click, read the screen. I named tests after the bug they guard, so a red line tells you what broke without opening a log.",
      "The five defects were: search ignoring letter case, zero or negative quantities accepted, the SAVE10 code taking a flat $10 off instead of 10 percent, the total not updating after removing an item, and checkout accepting \"sam@\" as an email.",
      "The tests check expected behaviour, not the current behaviour of the app. I ran the suite on the buggy build first, then on the fixed build.",
      "What a client gets: A bug report your developers can act on without a call to ask what I meant.",
      "An automated suite in plain JavaScript, in your repository, that runs with one command.",
      "Tests named after real risks, so they double as documentation.",
      "A failing-then-passing record, so you can see each fix actually worked."
    ],
    "speed": "This demo took one working session. For a real app, a small first pass like this (core flows, bug report, 10 to 20 tests) is usually a few days once I have access to a test environment. Larger apps are scoped after I have seen them. I only quote a time once I have looked at the app.",
    "cost": "No client money and no paid services were involved. The demo was built and run on my own machine, and no dollar figure per build is claimed. Anything that runs live for a client runs on the client's own accounts and keys, so their usage is never fronted by us.",
    "tested": "On the buggy build, 6 of 12 tests failed. Those 6 failures map to the 5 bugs, because the quantity bug has two tests. The other 6 passed, which shows the suite is not just failing at random. On the fixed build, all 12 passed. The clearest case is the discount: two Lemon Myrtle Tea at $15 with code SAVE10 came to $20.00 on the buggy build and $27.00 on the fixed one. The full run took 17.7 seconds on the fixed build, measured on my machine. The buggy run took about 100 seconds only because each failing check waits for its timeout before giving up.",
    "shots": [
      {
        "src": "/case-studies/demo-software-qa-test-automation-1-test-results-failing-vs-passing.webp",
        "alt": "Two columns of test results for the same 12 Playwright tests: 6 failing on the buggy build, 12 passing on the fixed build"
      },
      {
        "src": "/case-studies/demo-software-qa-test-automation-2-before-after-discount.webp",
        "alt": "Pantry Shop demo app side by side: on the left the buggy build shows a total of $20.00 after a 10 percent code, on the right the fixed build shows $27.00"
      },
      {
        "src": "/case-studies/demo-software-qa-test-automation-3-bug-discount-20-instead-of-27.webp",
        "alt": "Demo shop cart with two Lemon Myrtle Tea and code save10 applied, showing the wrong total of $20.00"
      }
    ],
    "wide": true,
    "note": "Demo project. Everything here was built to show the work. The app is a small shop I wrote with invented products and no real customer data. No client is involved."
  },
  {
    "slug": "web-scraping-lead-generation",
    "label": "SYNTHETIC",
    "sector": "Demo project: Web scraping and lead-list build with verification",
    "title": "Demo project: a robots-respecting lead list, deduped and verified",
    "teaser": "Demo project: scraped a synthetic directory into a deduped, verified CSV with a source column and counts, respecting robots.txt.",
    "cover": "/case-studies/demo-web-scraping-lead-generation-1-web-scraping-leads-csv.webp",
    "coverAlt": "Table of the first 14 rows of leads.csv showing business name, suburb, phone, email, verified flag and source page, labelled Demo project",
    "facts": [
      [
        "69",
        "unique rows from 116 raw rows, with 47 duplicates removed, in one run against a synthetic directory"
      ],
      [
        "61",
        "verified rows, with 8 rejected for broken emails; format checking only"
      ],
      [
        "1",
        "URL refused by robots.txt and never requested, as intended"
      ]
    ],
    "brief": "A typical request I see: \"Collect businesses from a public directory, remove the doubles, and give me a list I can actually use.\" The list has to say where each row came from, and it has to be collected politely.",
    "built": [
      "A small Python pipeline in four steps: fetch, clean, dedupe, verify. It outputs two CSV files (every unique row, and the verified rows only) plus a summary of the counts. Every row carries a source column with the exact page it came from.",
      "1. Robots first. The scraper reads robots.txt before anything else and checks every URL against it. The demo directory disallows /private/, so I tested that: the scraper checked one /private/ URL, robots.txt refused it, and that page was never requested. 2. Polite fetching. It follows the directory's own \"next\" links, identifies itself with a plain user agent and pauses between requests. 3. Dedupe. Names are normalised (case, \"Pty Ltd\", punctuation) and phone numbers reduced to digits. A row is a duplicate if the name and phone match, or the website matches. The first copy is kept. 4. Verify. Emails are checked for valid syntax and phones for a ten digit Australian format. Rows that fail are kept in the main file but flagged, so nothing silently disappears.",
      "What a client gets: The verified CSV and the full CSV, with a source column on every row",
      "A one page count summary like the screenshot above",
      "The script, so you can rerun it",
      "A plain note on what was checked and what was not",
      "A source choice limited to sites whose robots.txt and terms allow automated access"
    ],
    "speed": "A small directory like this one is same day. Larger or messier sources take longer, and I will tell you the timing once I have looked at the source and its robots.txt. If a site does not allow scraping, I will say so and suggest another route rather than push past it.",
    "cost": "No client money and no paid services were involved. The demo was built and run on my own machine, and no dollar figure per build is claimed. Anything that runs live for a client runs on the client's own accounts and keys, so their usage is never fronted by us.",
    "tested": "On one run against the synthetic directory:. 6 pages fetched in 0.53 seconds. 116 raw rows collected. 47 duplicates removed, leaving 69 unique rows. 61 verified rows, 8 rejected (broken emails such as \"info@@bad.example.com\"). 1 URL refused by robots.txt, as intended (never requested). Those figures come from my own test data, which I seeded with duplicates and bad emails on purpose. Some of the duplicate count is accidental name collisions in the generator that share a website, so it is not a promise about any real directory. Verification here is format checking only. I did not test whether mailboxes accept mail.",
    "shots": [
      {
        "src": "/case-studies/demo-web-scraping-lead-generation-1-web-scraping-leads-csv.webp",
        "alt": "Table of the first 14 rows of leads.csv showing business name, suburb, phone, email, verified flag and source page, labelled Demo project"
      },
      {
        "src": "/case-studies/demo-web-scraping-lead-generation-2-web-scraping-pipeline-summary.webp",
        "alt": "Pipeline summary showing 116 raw rows, 47 duplicates removed, 69 unique rows and 61 verified rows, plus a sample of rejected emails"
      }
    ],
    "wide": true,
    "note": "Demo project. This is a capability demo I built to show how I work. It is not a client job. The data is synthetic: I generated a small trades directory of invented businesses on example.com domains and served it locally, so no real company's details were touched."
  },
  {
    "slug": "whatsapp-ai-chat-automation",
    "label": "SYNTHETIC",
    "sector": "Demo project: WhatsApp-style AI chat automation flow",
    "title": "Demo project: WhatsApp-style AI chat automation flow",
    "teaser": "Demo project: a simulated WhatsApp chat handler with webhook, intent routing and FAQ answers, tested locally on synthetic data.",
    "cover": "/case-studies/demo-whatsapp-ai-chat-automation-1-chat.webp",
    "coverAlt": "Mock WhatsApp-style chat with a demo bike workshop bot answering greeting, price, e-bike and booking messages, each labelled with its detected intent",
    "facts": [
      [
        "29 of 29",
        "test messages routed to the expected intent; I wrote and tuned them, so this shows the logic works, not real-world accuracy"
      ],
      [
        "2.9 ms",
        "median response over a real local HTTP endpoint, slowest 14.7 ms, on my machine"
      ],
      [
        "4",
        "automated tests cover the booking flow and non-text messages, all passing"
      ]
    ],
    "brief": "A small service business gets the same questions all day: opening hours, prices, how long a job takes, and requests to book. I set myself the brief a business owner might send: answer the common questions instantly, take a booking in a few messages, and hand over to a person when the customer asks for one.",
    "built": [
      "A chat handler in plain Python with no third-party packages. It has a webhook endpoint that accepts a message payload shaped like the WhatsApp Cloud API format, an intent router, a set of FAQ answers, a short booking conversation that remembers where the customer is up to, and a handover to a human. I also wrote a local test runner and a mock chat screen.",
      "A message arrives at the webhook as JSON. The router scores it against keyword lists for each intent (hours, prices, turnaround, location, e-bikes, warranty, booking, human, greeting). The highest score wins, and ties go to the more important intent, so \"human\" beats everything. FAQ intents return a fixed, pre-written answer. Booking starts a small state machine that asks for a day, then a name, then confirms. Anything it cannot place gets an honest fallback that offers a person, rather than a guess.",
      "I kept the answers fixed on purpose. In a client version, every reply a customer sees would be written and approved by the business, so the bot cannot invent a price. An AI model can be added for free-text questions later, but the fixed answers stay as the safe floor.",
      "What a client gets: The working handler, the test runner and the source, with the FAQ answers replaced by your own.",
      "Your questions mapped to intents, using a sample of your real enquiries, then measured on messages I have not seen before.",
      "Connection to the WhatsApp Business platform or another channel, once you have approved account access.",
      "Plain handover rules, so a person always picks up what the bot cannot answer."
    ],
    "speed": "This demo took a single working session. A client version with your own FAQ, a tested intent set and a staging webhook is typically a few days, and I confirm the timeline after seeing your real questions.",
    "cost": "No client money and no paid services were involved. The demo was built and run on my own machine, and no dollar figure per build is claimed. Anything that runs live for a client runs on the client's own accounts and keys, so their usage is never fronted by us.",
    "tested": "29 of 29 test messages were routed to the expected intent. Caution: I wrote those test messages and tuned the keywords while building, so this shows the logic works, not how it would score on a real customer's messages. Over the real local HTTP endpoint, the median response was 2.9 ms and the slowest 14.7 ms across those 29 requests (run on my own machine, no network; repeat runs vary by a few milliseconds, as the test output image shows). The multi-step booking flow and non-text messages (such as an image) are covered by automated tests, 4 tests in total, all passing.",
    "shots": [
      {
        "src": "/case-studies/demo-whatsapp-ai-chat-automation-1-chat.webp",
        "alt": "Mock WhatsApp-style chat with a demo bike workshop bot answering greeting, price, e-bike and booking messages, each labelled with its detected intent"
      },
      {
        "src": "/case-studies/demo-whatsapp-ai-chat-automation-2-tests.webp",
        "alt": "Terminal output showing four passing tests, 29 of 29 intent cases correct and median webhook response time"
      }
    ],
    "wide": true,
    "note": "Demo project. This was built to show what I can deliver. It is not a client job. The business (\"Sample Bike Workshop\"), the phone numbers and every message are synthetic, and nothing connects to a real WhatsApp account."
  },
  {
    "slug": "zendesk-support-agent-slack-escalation",
    "label": "SYNTHETIC",
    "sector": "Demo project: Helpdesk support agent with customer-effort scoring and Slack escalation",
    "title": "Demo: helpdesk support agent with customer-effort scoring and Slack escalation",
    "teaser": "Demo project: a support agent scores 120 synthetic tickets, drafts easy replies and escalates the hard ones to a mock Slack channel.",
    "cover": "/case-studies/demo-zendesk-support-agent-slack-escalation-1-feed.webp",
    "coverAlt": "Dashboard of 120 scored synthetic tickets showing effort score and action, labelled Demo project",
    "facts": [
      [
        "120",
        "synthetic tickets handled in 0.015 seconds: 72 replies drafted, 27 queued for review, 21 escalated"
      ],
      [
        "21 of 21",
        "tickets I had labelled high effort were escalated, and no angry ticket got an automatic reply"
      ],
      [
        "9",
        "tests pass"
      ]
    ],
    "brief": "The job on offer is a support agent that reads incoming tickets, works out how much effort the customer is already putting in, answers the easy ones and hands the painful ones to a person in Slack. For this demo I built a small version of that end to end.",
    "built": [
      "A generator that produces 120 invented tickets (seeded, so the run repeats exactly).",
      "An agent that scores each ticket from 0 to 100 on customer effort, then routes it.",
      "Drafted replies for common, low-effort questions such as password resets, invoices and opening hours.",
      "Mock Slack messages for anything scoring 60 or above.",
      "Nine unit tests and a dashboard I screenshotted for this page.",
      "The score adds points for repeat contacts and for signals in the text: anger, legal threats, refund or cancel requests, urgency, and \"nobody has replied\". It is capped at 100. Routing then follows three rules:",
      "Score of 60 or more: escalate to Slack with the score, prior contacts and the signals that fired.",
      "Known low-effort topic: draft a reply for approval.",
      "Anything else: leave it in the queue for a human.",
      "The scorer here is rule based, so it runs offline, costs nothing per ticket and gives the same answer every time. On a live job I would wire the same routing to a language model for drafting and to the client's real helpdesk and Slack, using their keys.",
      "What a client gets: The working code and tests, with a readable score so you can see why a ticket was escalated.",
      "Thresholds and signals tuned on a sample of your own tickets.",
      "Drafts in your tone, and Slack messages routed to the right channel.",
      "A short handover note covering how to adjust the rules."
    ],
    "speed": "A working first version of this size takes me about a day. Connecting it to your live helpdesk and Slack, and tuning it on real tickets, usually takes a few more days depending on access.",
    "cost": "No client money and no paid services were involved. The demo was built and run on my own machine, and no dollar figure per build is claimed. Anything that runs live for a client runs on the client's own accounts and keys, so their usage is never fronted by us.",
    "tested": "On the 120 synthetic tickets, one run took 0.015 seconds. It drafted 72 replies, queued 27 for review and escalated 21. All 21 tickets I had labelled as high effort were escalated, none were missed, and no angry ticket got an automatic reply. All nine tests pass. An honest caveat: I wrote the tickets and the scoring rules, so these numbers show the pipeline works, not how accurate it would be on a real inbox. That needs a sample of your own tickets.",
    "shots": [
      {
        "src": "/case-studies/demo-zendesk-support-agent-slack-escalation-1-feed.webp",
        "alt": "Dashboard of 120 scored synthetic tickets showing effort score and action, labelled Demo project"
      },
      {
        "src": "/case-studies/demo-zendesk-support-agent-slack-escalation-2-slack.webp",
        "alt": "Mock Slack channel showing escalation messages with effort score, prior contacts and signals"
      },
      {
        "src": "/case-studies/demo-zendesk-support-agent-slack-escalation-3-drafts-tests.webp",
        "alt": "Drafted low-effort replies beside a passing run of nine unit tests"
      }
    ],
    "wide": true,
    "note": "Demo project. Everything below runs on synthetic tickets I generated myself. No real customers, no real helpdesk account, no real Slack workspace."
  }
];
