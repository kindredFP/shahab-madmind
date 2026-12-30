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
  increased energy levels. The sign-up form posts the visitor's name and
  email to AWeber, which adds them to the list and sends them back to the
  page with a confirmation message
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
- On-page booking form that drafts a message to text to Shahab — no app
  opens when a visitor taps Book

The page has a `noindex, nofollow` robots tag while it is a preview.
Remove it before launch.

## File structure

```text
shahab-madmind/
├── index.html           # the whole site — markup, styles, scripts, and photos
├── sample-program.pdf   # placeholder free program (test only)
├── .github/workflows/
│   ├── deploy.yml       # builds the blog and deploys the site to GitHub Pages
│   └── check.yml        # builds the site on pull requests, without deploying
├── .nojekyll            # only used if Pages deploys from a branch again
├── .pages.yml           # Pages CMS config for the trial blog
├── blog/                # trial Astro blog, published at /blog/ (see blog/README.md)
└── README.md            # this file
```

Both photos — Shahab's portrait and the free-program tablet cover — are
embedded directly in `index.html`. There is no `assets/` or `images/`
folder.

## Preview locally

Serve the folder with a local web server. The free-program form can't
submit from a file opened directly in the browser.

```sh
python3 -m http.server 8000
```

Then open http://localhost:8000/. There is no build step and there are no
dependencies. Each test sign-up creates a real subscriber in AWeber, so
use your own address and delete it afterwards.

## Deploy

The "Deploy to GitHub Pages" workflow (`.github/workflows/deploy.yml`)
runs on every push to `main`, including merged pull requests. You can
also run it by hand from the repository's Actions tab. It builds the blog,
then publishes:

- `index.html` and `sample-program.pdf` at https://palattao.net/shahab-madmind/
- the blog at https://palattao.net/shahab-madmind/blog/

There is nothing to upload by hand, and pushing other branches deploys
nothing. Only the files the workflow copies are published, so a new file
at the repository root also needs adding to its "Assemble site" step.

The repository's Pages setting must be **Settings → Pages → Build and
deployment → Source: GitHub Actions**. `.nojekyll` only matters if that
is switched back to "Deploy from a branch".

`sample-program.pdf` is a one-page placeholder marked as a test. Replace
it with the real program before launch. AWeber sends it: a campaign
emails new subscribers a link to
https://palattao.net/shahab-madmind/sample-program.pdf.

## Pull request check

The "PR build check" workflow (`.github/workflows/check.yml`) runs on
every pull request into `main` and on each new push to it. It builds the
blog and assembles the site the same way as the deploy, but publishes
nothing. A green check on the pull request means the merge will deploy.
The check doesn't block merging.

Pages CMS saves go straight to `main`, so they skip the check. If one
breaks the build, the deploy fails and the live site stays on the last
good version.

Both workflows have an "Assemble site" step. Change them together.

## Before final launch — confirm with Shahab

- [ ] Whether the Calendly link is right for all three coaching buttons.
- [ ] Youth training: in person, online or both; ages; and whether Sport
      Specific Training merges with it.
- [ ] Whether Life Coaching is removed completely.
- [ ] A real training-session photo for the About section, which reuses
      the hero portrait for now.
- [ ] Second Instagram handle, @shahab_mentalitycoach, alongside
      @shahab_madmind.
- [ ] The free-program tablet cover art spells his name "NIGRILNI" —
      that typo is in the original artwork and needs a corrected cover.
- [ ] A mailing address for the footer of AWeber emails. Canada's
      anti-spam law (CASL) requires the sender's address in them.
- [ ] The real 4-week program PDF to replace `sample-program.pdf`.
- [ ] A privacy policy page, then link it from the consent text.

## AWeber setup

- The form in `index.html` uses Francis's test AWeber account for now:
  it posts to `https://palattao.optin.com/scripts/addlead.pl` with list
  `awlist6993462` and web form `267221207`. Before launch, copy these
  from the raw HTML of a form in Shahab's own AWeber account: the form
  `action`, the `listname` and `meta_web_form_id` values, and the
  `displays.htm` image address (it counts form views).
- On submit, the page tags the subscriber with where they came from
  (`referrer_` plus the referring page, or `referrer_direct`).
- AWeber returns visitors to the page with `?signup=new` (new
  subscribers) or `?signup=onlist` (already subscribed), and the page
  shows the matching message. The script builds these return addresses
  from the current page, so they keep working on a new domain.
- Confirmed opt-in is on: new subscribers stay Unconfirmed until they
  click the link in AWeber's confirmation email.
- A campaign then emails them a link to
  https://palattao.net/shahab-madmind/sample-program.pdf.
- Delete test subscribers after testing.

## Later

- New free-program thumbnail and better photos.
- Multi-page version: Home, Youth Development, Corporate, Blog,
  About/Contact.
- Custom domain and Cloudflare hosting. Builds and deploys already run
  automatically through GitHub Actions.
