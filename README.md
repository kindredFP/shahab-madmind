# MadMind Coaching — Shahab Nilgiri

A clean, professional one-page website for trainer **Shahab Nilgiri** of
**MadMind Coaching** (Milton & GTA), built around his coaching pillars:
**Mentality. Adaptation. Discipline.**

- **Preview:** https://palattao.net/shahab-madmind/
- **Original site:** https://shahabnilgiri.com/
- **Phone:** 647-526-6911

## What's on the page

- Hero with Shahab's portrait and the three MadMind pillars
- Free 4-week MadMind workout program, with its three benefits:
  gain self-confidence, improved muscle tone and strength, and
  increased energy levels
- Three coaching options: MadMind Training (in person or Zoom),
  8-week Online Fitness Coaching, and Life Coaching (in person or Zoom)
- How it works, in three steps
- About Shahab — his story and credentials
- Client testimonials (Jessica, Ryan A., and Blake M.)
- On-page booking form — no app opens when a visitor taps Book

## File structure

```text
shahab-madmind/
├── index.html                        # the whole site — markup, styles, scripts
├── README.md                         # this file
└── assets/
    ├── shahab-portrait.png           # hero headshot
    └── madmind-program-tablet.png    # free 4-week program cover
```

> **Important:** `index.html` references the photos by relative path
> (`assets/shahab-portrait.png` and `assets/madmind-program-tablet.png`).
> Always upload `index.html` **together with the `assets/` folder**, keeping
> the same structure — uploading the HTML on its own will break both photos.

## Preview locally

Open `index.html` in any browser. No build step, server, or dependencies
are required; the only external request is Google Fonts.

## Deploy

Upload the contents of this folder to the `shahab-madmind/` directory on
palattao.net, preserving the structure above, then check
https://palattao.net/shahab-madmind/ on desktop and mobile.

## How the forms work

There is no backend yet. The free-program form and the booking form stay
on the page: they validate the visitor's details inline, pre-select the
program the visitor tapped, and draft a copyable message the visitor can
text to Shahab at 647-526-6911. Nothing is submitted or stored.

To collect signups automatically later, point the forms at a real email
address or a form service and remove the copy-and-text step.

## Editing

- **Text:** all copy lives directly in `index.html` — search for the
  heading you want to change.
- **Photos:** replace the files in `assets/`, keeping the same filenames,
  or update the two `src="assets/…"` paths in `index.html`.
- **Coaching photo:** the About section still has a labelled placeholder
  panel ("Shahab coaching in action"). Drop in a real training-session
  photo when Shahab sends one, or hide the panel until then.

## Content sources

Core copy — services, free program and benefits, About story, quote, and
testimonials — comes from Shahab's original site. His credentials
(Precision Nutrition Level 1, canfitpro Personal Trainer Specialist, and
Agatsu Kettlebell Certification) and the pillar definitions come from his
own trainer profiles. No prices or email address are shown for paid
coaching, matching the original site.

## Before final launch — confirm with Shahab

- [ ] Years of experience: the page repeats "7+ years" from the original
      site; a newer listing says more than 10 years.
- [ ] Real coaching photo to replace the About placeholder panel.
- [ ] Second Instagram handle, @shahab_mentalitycoach, alongside
      @shahab_madmind.
- [ ] Whether to add the original site's other pages: Sport Specific
      Training, Corporate Training, and Courses & Products.
- [ ] The free-program tablet cover art spells his name "NIGRILNI" —
      that typo is in the original artwork and needs a corrected cover.
- [ ] A real email or form service if signups should be collected
      automatically instead of by text message.
