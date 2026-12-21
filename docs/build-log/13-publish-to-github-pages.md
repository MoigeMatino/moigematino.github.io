# 13: Published on GitHub Pages, and linked from the GitHub profile

Date: 2026-12-21. Status: live at https://moigematino.github.io

## In plain words

The site is on the internet now, for free, at moigematino.github.io. Every time a change is saved
to GitHub, GitHub rebuilds the site and puts the new version up by itself, in about a minute. The
two unfinished articles stay off the public site until they're marked ready. The owner's GitHub
profile now introduces her and links to the site.

## Plan

1. Check what would become public: unfinished articles, personal details, the email in commits.
2. Leave drafts out of the published site.
3. Add a GitHub Actions workflow that builds the site and publishes it to Pages.
4. Create the public repository `MoigeMatino/moigematino.github.io`, turn Pages on, push.
5. Add the site to the profile README and the profile's website field.

## What was done, and why

- **Drafts are hidden in the built site.** `allPosts()` (the one function every page uses) skips
  articles with `draft: true` unless running `npm run dev`. Articles only go public when
  they're published, so the planned launch dates hold. The Projects page also drops links to
  articles that aren't published yet (the tariff-rag "Article" link), so it never links to a
  missing page.
- **Commit email.** All local commits used the owner's work email, which a public repository
  would expose in every commit. Before the first push they were rewritten to GitHub's private
  address (`…@users.noreply.github.com`), which still credits her profile; the repository's own
  git setting now uses it for future commits. The whole history was searched afterwards: no
  personal email remains in any commit or file.
- **The deploy workflow** (`.github/workflows/deploy.yml`) uses Astro's official action
  (`withastro/action@v6`, Node 24) and GitHub's `deploy-pages@v5`, current versions checked on
  GitHub. It runs on every push to `main`, or by hand.
- **The repository name** `moigematino.github.io` makes it a GitHub "user site": served at the
  root of the address, with no extra path, which matches `site` in `astro.config.mjs`.
- **Pages switched on before the first push** (source: GitHub Actions), so the first run could
  deploy.
- **Profile:** the profile README (`MoigeMatino/MoigeMatino`) opens with a short introduction from
  the About page, the site link, tariff-rag with its live demo, and links to articles, projects
  and LinkedIn. The GitRoll badge is kept below. The profile's website field is set to the site.

## Snag

The first push was refused: GitHub doesn't let a login without the `workflow` permission add a
workflow file. The owner granted it (and `user`, for the profile website field) with
`gh auth refresh -h github.com -s workflow,user`.

## How it was checked

- The first deploy run passed (build, then deploy).
- On the live site: home, projects, about, RSS, an imported article, its image and the wallpaper
  all load; a draft's address returns 404; no "draft" label on the home page.
- A screenshot of the live home page matches the local build.

## Learnings

1. **Check what a push makes public before the first one.** Commit emails can't be taken back once
   published; rewriting them locally first costs nothing.
2. **Drafts should be a build rule, not a habit.** One filter in one place keeps them out of every
   page, the feed and the links.
3. **Workflow files need their own permission,** separate from pushing code.

## Questions you could be asked

- **What does it cost to host?** Nothing: GitHub Pages is free for public repositories.
- **How do you publish a new article?** Write it, set `draft: false` (or remove the line), push to
  `main`. The workflow publishes it in about a minute.
- **Why not Render, like tariff-rag?** The site is static files; Pages serves those for free with
  no server to sleep or wake. Render is for the tariff-rag API, which runs code.
