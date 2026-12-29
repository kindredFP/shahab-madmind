# MadMind blog (trial)

A trial Astro blog for testing Pages CMS. It is built for
https://palattao.net/shahab-madmind/blog/, but isn't published there yet.
Every page has a `noindex` tag, and the main site does not link to it.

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

Not set up yet. GitHub Pages serves the repository's files as they are and
doesn't build Astro, and `blog/dist/` isn't committed, so
https://palattao.net/shahab-madmind/blog/ returns 404. Publishing needs a
GitHub Actions workflow that builds the blog and deploys it together with
`index.html`. Until then, test with `npm run dev` or `npm run preview`.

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
their images. Saving in Pages CMS commits to the branch you are editing.
Run `git pull` to see the change locally.

## Remove the blog

1. Delete the `blog/` folder and `.pages.yml`.
2. Remove the `node_modules/`, `blog/dist/` and `blog/.astro/` lines from
   `.gitignore`.
3. Merge the change into `main`. Nothing is deployed for the blog, so there
   is nothing to delete on palattao.net.
