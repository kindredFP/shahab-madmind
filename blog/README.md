# MadMind blog (trial)

A trial Astro blog for testing Pages CMS, published at
https://palattao.net/shahab-madmind/blog/. Every page has a `noindex`
tag, and the main site does not link to it.

## Run locally

```sh
cd blog
npm install
npm run dev
```

Open http://localhost:4321/shahab-madmind/blog/

## Build

```sh
npm run build
```

The site is written to `blog/dist/`. Check it with `npm run preview`.

## Publishing

Every push to `main` runs the "Deploy to GitHub Pages" workflow
(`.github/workflows/deploy.yml`). It builds the blog and publishes
`blog/dist/` at https://palattao.net/shahab-madmind/blog/ alongside the
main site. Don't commit `blog/dist/`; the workflow builds it.

## Posts

Posts are Markdown files in `src/content/posts/`, with front matter:

| Field   | Required | Notes                                   |
| ------- | -------- | --------------------------------------- |
| title   | yes      |                                         |
| date    | yes      | `yyyy-MM-dd`; the list is newest first  |
| summary | no       | shown on the post list and post page    |
| cover   | no       | image in `src/assets/posts/`            |

The text below the front matter is the post body. Keep posts directly in
`src/content/posts/`, not in subfolders, so image paths like
`../../assets/posts/photo.jpg` resolve.

## Pages CMS

`.pages.yml` at the repository root shows editors only the blog posts and
their images. Saving in Pages CMS commits to the branch you are editing:
a save on `main` publishes within a few minutes, and a save on another
branch publishes when that branch is merged. Run `git pull` to see the
change locally.

## Remove the blog

1. Delete the `blog/` folder and `.pages.yml`.
2. Remove the `node_modules/`, `blog/dist/` and `blog/.astro/` lines from
   `.gitignore`.
3. In `.github/workflows/deploy.yml`, remove the "Install blog
   dependencies" and "Build blog" steps and the `cp -R blog/dist _site/blog`
   line.
4. Merge the change into `main`. The next deploy publishes the site
   without `/blog/`.
