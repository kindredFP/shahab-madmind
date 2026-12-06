# MadMind Coaching — Shahab Nilgiri

A clean, professional one-page website for trainer **Shahab Nilgiri** of
**MadMind Coaching** (Milton & GTA), built around his coaching pillars:
**Mentality. Adaptation. Discipline.**

- **Preview:** https://palattao.net/shahab-madmind/
- **Repository:** https://github.com/kindredFP/shahab-madmind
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
- **Sport Specific Training** — including work over the last 5 years with
  Milton Mets Baseball, Milton Marlins Swim Team, Muay Thai Ontario,
  Ontario Scholastic Basketball Association, and Juel Basketball League
  Ontario
- **Corporate Training** — tailored team programs, with a complimentary
  coffee call booked through Calendly:
  https://calendly.com/shahabmadmind/30min
- **Courses & resources** — a slim three-card row covering Stress
  Reduction, the Whole Body Flexibility & Mobility course on Udemy
  (https://www.udemy.com/course/mobility-corporate-individual/), and the
  $17 "10 Ways To Ease Joint Pain" ebook with a complimentary
  15-minute call
- About Shahab — his story and credentials
- Client testimonials (Jessica, Ryan A., and Blake M.)
- On-page booking form — no app opens when a visitor taps Book

## File structure

```text
shahab-madmind/
├── index.html   # the whole site — markup, styles, scripts, and photos
└── README.md    # this file
```

Both photos — Shahab's portrait and the free-program tablet cover — are
embedded directly in `index.html`. There is no `assets/` or `images/`
folder to upload, so the single HTML file can be deployed on its own.

## Preview locally

Open `index.html` in any browser. No build step, server, or dependencies
are required; the only external request is Google Fonts. Links to
Calendly and Udemy open their respective sites.

## Deploy

Upload `index.html` to the `shahab-madmind/` directory on palattao.net,
then check https://palattao.net/shahab-madmind/ on desktop and mobile.
To update the site, replace that one file with the new version.

## How the forms work

There is no backend yet. The single free-program form and the booking
form stay on the page: they validate the visitor's details inline,
pre-select the program the visitor tapped (including Sport Specific,
Corporate, and Courses options), and draft a copyable message the
visitor can text to Shahab at 647-526-6911. Nothing is submitted or
stored. Corporate coffee calls are the exception — that button links
directly to Shahab's Calendly page.

To collect signups automatically later, point the forms at a real email
address or a form service and remove the copy-and-text step.

## Editing

- **Text:** all copy lives directly in `index.html` — search for the
  heading you want to change.
- **Photos:** the portrait and program cover are embedded in
  `index.html` as base64 data. To swap one, replace its embedded data
  or point that image at a hosted file instead.
- **Coaching photo:** the About section still has a labelled placeholder
  panel. Drop in a real training-session photo when Shahab sends one,
  or hide the panel until then.

## Content sources

Core copy — services, free program and benefits, Sport Specific
Training, Corporate Training, Courses & resources, About story, quote,
and testimonials — comes from Shahab's original site, including its
Training, Sport Specific Training, Corporate Training, and Courses &
Products pages. His credentials (Precision Nutrition Level 1, canfitpro
Personal Trainer Specialist, and Agatsu Kettlebell Certification) and
the pillar definitions come from his own trainer profiles. No prices or
email address are shown for paid coaching, matching the original site;
the $17 ebook price is from the original Courses & Products page.

## Before final launch — confirm with Shahab

- [ ] Years of experience: the page repeats "7+ years" from the original
      site; a newer listing says more than 10 years.
- [ ] Real coaching photo to replace the About placeholder panel.
- [ ] Second Instagram handle, @shahab_mentalitycoach, alongside
      @shahab_madmind.
- [ ] The free-program tablet cover art spells his name "NIGRILNI" —
      that typo is in the original artwork and needs a corrected cover.
- [ ] A real email or form service if signups should be collected
      automatically instead of by text message.
