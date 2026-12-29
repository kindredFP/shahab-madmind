# MadMind blog (trial)

A trial Astro blog for testing Pages CMS. It builds to static files served
at https://palattao.net/shahab-madmind/blog/. Every page has a `noindex`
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

## Upload

Upload the contents of `blog/dist/` to `shahab-madmind/blog/` on
palattao.net, replacing what is there.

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
their images. Saving in Pages CMS commits to the repository; build and
upload again to publish the change.

## Remove the blog

1. Delete the `blog/` folder and `.pages.yml`.
2. Remove the `node_modules/`, `blog/dist/` and `blog/.astro/` lines from
   `.gitignore`.
3. Delete `shahab-madmind/blog/` on palattao.net.
