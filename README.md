# MadMind Coaching — Shahab Nilgiri

A clean, professional one-page website for trainer **Shahab Nilgiri** of
**MadMind Coaching** (Milton & GTA), built around his coaching pillars:
**Mentality. Adaptation. Discipline.**

- **Preview:** https://palattao.net/shahab-madmind/
- **Repository:** https://github.com/kindredFP/shahab-madmind
- **Original site:** https://shahabnilgiri.com/
- **Phone:** 647-526-6911

## What's on the page

- Hero with Shahab's portrait, the three MadMind pillars, "Build Strength.
  Move Better. Elevate Your Performance.", and his credentials: 10+ years
  in fitness, Precision Nutrition Level 1 Coach, CanFitPro Personal Trainer
  Specialist, and Agatsu Kettlebell Specialist
- Free 4-week MadMind workout program, with its three benefits:
  gain self-confidence, improved muscle tone and strength, and
  increased energy levels
- Three coaching options: MadMind Training (in person or Zoom),
  8-week Online Fitness Coaching, and Youth Development & Performance
  Training. Each has a "Book A Call With Me" button that opens
  https://calendly.com/shahabmadmind/30min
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

The page has a `noindex, nofollow` robots tag while it is a preview.
Remove it before launch.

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

## Before final launch — confirm with Shahab

- [ ] Whether the Calendly link is right for all three coaching buttons.
- [ ] Youth training: in person, online or both; ages; and whether Sport
      Specific Training merges with it.
- [ ] Whether Life Coaching is removed completely.
- [ ] Real coaching photo to replace the About placeholder panel.
- [ ] Second Instagram handle, @shahab_mentalitycoach, alongside
      @shahab_madmind.
- [ ] The free-program tablet cover art spells his name "NIGRILNI" —
      that typo is in the original artwork and needs a corrected cover.
- [ ] A real email or form service if signups should be collected
      automatically instead of by text message.

## Later

- Free program sign-up emails the PDF and adds the person to a MailerLite
  list, with clear consent wording.
- New free-program thumbnail and better photos.
- Multi-page version: Home, Youth Development, Corporate, Blog,
  About/Contact.
- Custom domain and Cloudflare hosting with automatic builds.
