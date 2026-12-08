# SEO engine

Writes two blog posts a day for www.integrate-tech.co.uk:
- one about a place, for example "roofing leads in Chorley"
- one about a service, for example "Meta ads for heating engineers"

Every post goes through code-based checks before it's saved, and every one links to `/contact`.

It runs itself on GitHub Actions. Each morning it writes the posts and adds them to a pull request for you to review. When you merge, the posts go live on the site.

It publishes articles only; nothing is posted to social media. See [Social media (later)](#social-media-later).

**Contents:** [How a post is made](#how-a-post-is-made) · [The daily schedule](#the-daily-schedule-github-actions) · [Setup checklist](#setup-checklist) · [Running it locally](#running-it-locally) · [Adding places and services](#adding-places-and-services) · [Social media (later)](#social-media-later) · [Secrets](#secrets)

## How a post is made

1. **Pick a topic.** [lib/topics.ts](lib/topics.ts) picks one location topic and one service topic from [data/](data/). It skips topics already in the ledger and topics that overlap an existing post's title.
2. **Generate.** [lib/claude.ts](lib/claude.ts) asks Claude (`claude-sonnet-5`) for structured JSON: title, slug, meta description, excerpt, target keyword and MDX body. The prompt ([lib/prompts.ts](lib/prompts.ts)) carries:
   - the brand context
   - the hard rules
   - the local notes for the place
   - the list of pages that exist, so links can only point at real pages
3. **Check.** [lib/gate.ts](lib/gate.ts) rejects the post if any of these fail:
   - word count out of range (location posts 1,300 to 1,900, service posts 1,800 to 2,600)
   - not in the post format below: first paragraph over 70 words, fewer than 6 `##` sections or fewer than 2 worded as questions, no comparison table (or a malformed one), no numbered checklist of 5 or more steps, an FAQ answer outside 30 to 110 words
   - a body cut off mid-sentence
   - an em dash anywhere, or a spaced hyphen or double hyphen used as a dash
   - a banned phrase, including unverified claims like "our clients" or "we've seen"
   - title over 70 characters, or meta description not 140 to 160 characters
   - target keyword missing from the title, first paragraph, a `##` heading or the meta description
   - no in-body link to `/contact`
   - fewer than 2 other internal links, or any link to a page that doesn't exist
   - any external link
   - duplicate slug or title, or a title too close to an existing one
   - body too similar to an existing post (word 5-gram Jaccard above 0.3)
   - FAQ section missing, or not 5 to 6 questions
   - location posts only: the town named fewer than 3 times, or fewer than 2 nearby towns named
   - anything that isn't plain markdown (HTML, code, curly braces, import/export; tables are allowed), or MDX that doesn't compile
4. **Retry**, up to twice. If the gate fails, the model gets the list of failures and writes the post again. If it still fails:
   - the post is skipped for the day
   - it's recorded as `failed` in the ledger
   - a GitHub issue is opened

   A topic that fails twice is retired. A problem with the API itself stops the run without recording anything (bad key, no credit, outage); it doesn't count against the topic.
5. **Save.** The post goes to `content/blog/<slug>.mdx`, and the topic is added to [data/ledger.json](data/ledger.json).

## Post format

Every post, location or service, is written so that AI assistants (ChatGPT, Perplexity, Google AI Overviews) and search engines can quote a passage from it without the rest of the page:

- The first sentence answers the question in the title. The first paragraph is the short answer, the second the main exception, the third what the post covers.
- Six or more `##` sections (eight to ten is usual in a service post). At least two are worded as the question a person would type. Every section opens with its answer and makes sense read alone.
- One comparison table (situation, what usually happens, what to check) and one numbered checklist.
- Five or six FAQs at the end, each answer complete in itself. The site turns these into FAQ schema.

The numbers live in `config.ts` under `article.format`. The table and checklist restate what the post explains: they are never a place for a figure the rules would not allow in a sentence.

Posts dated before `article.format.since` were written to the older, shorter shape. `npm run seo:check` still passes them against the old minimums (`article.legacy`) and lists what they are missing as notes, so they can be brought into the format when next edited.

Posts have no generated images. The blog shows its standard drawn cover for them.

All settings are in [config.ts](config.ts), including the model, word ranges, thresholds, banned phrases and retry count.

## The daily schedule (GitHub Actions)

[seo-generate.yml](../.github/workflows/seo-generate.yml) runs every day at 05:00 UTC. That's 06:00 UK in summer and 05:00 in winter, because GitHub cron only runs in UTC. You can also run it by hand from the Actions tab. What it does depends on `PUBLISH_MODE`:

- `pr` (the default): the day's posts and ledger update go on the branch `seo/pending-posts`, in one pull request titled "SEO engine: new blog posts to review".
  - The PR description lists every post with its keyword, word count and meta description. Vercel's preview deployment on the PR shows the posts as they'll look.
  - While the PR is open, each day's posts are added to it. That keeps the ledger continuous, so topics can't repeat even if you don't merge for a week.
  - To drop a post, delete its `.mdx` on the branch before merging. To change wording, edit the file there.
  - Once you merge (or close) the PR, the next run starts a fresh one.
- `auto`: posts are committed straight to `main` and go live on the next deploy.

**Failures open a GitHub issue** labelled `seo-engine`: a post that failed the gate twice, or a run that crashed. Each run's log is attached to the run as an artifact (`seo-generate-log`).

## Setup checklist

1. **Anthropic:** create an API key at console.anthropic.com and add credit under Billing.
2. **GitHub repository settings:**
   - **Secrets and variables → Actions → Secrets:** add `ANTHROPIC_API_KEY`. `SITE_URL` is optional and defaults to `https://www.integrate-tech.co.uk`.
   - **Secrets and variables → Actions → Variables:** optionally add `PUBLISH_MODE` = `pr` or `auto`. Unset means `pr`.
   - **Actions → General → Workflow permissions:** choose "Read and write permissions" and tick "Allow GitHub Actions to create and approve pull requests".
   - Optional: **General → Pull Requests →** "Automatically delete head branches".
3. **Merge the engine into `main`.** Scheduled and manual workflows only run from the default branch.
4. **Test by hand from the Actions tab:** run "SEO generate", review the PR it opens, and merge it.

**Switching from `pr` to `auto`:** set the `PUBLISH_MODE` variable to `auto`. Posts then go live every morning without review. Switch back any time.

## Running it locally

Put your Anthropic API key in `.env.local` at the project root. Git ignores that file, and the engine reads it automatically:

```
ANTHROPIC_API_KEY=sk-ant-api03-...
```

| Command | What it does |
|---|---|
| `npm run seo:generate -- --plan` | Shows which topics would be picked today. No API call, no cost. |
| `npm run seo:generate -- --dry-run` | Generates both posts into a temp folder and prints where. Doesn't touch the ledger, the blog or GitHub. |
| `npm run seo:generate` | Generates today's posts into `content/blog/` and updates the ledger. |
| `npm run seo:generate -- --only location` | Only the location post. Use `--only service` for the other one. |
| `npm run seo:generate -- --location chorley --audience roofers --angle leads` | One location post on a topic you choose. Angles: `leads`, `marketing`, `website`. |
| `npm run seo:generate -- --service meta-ads --audience plumbers` | One service post on a topic you choose. |
| `npm run seo:check` | Runs the quality gate over every post in `content/blog/`. You can pass file paths instead, including dry-run output. |

Every run prints:
- the topics picked
- the gate result for each attempt
- tokens used and an approximate cost

It also saves a summary to `seo-engine/logs/generate-<date>.json`, which is git-ignored. The summary includes any rejected drafts, so you can see why they failed.

A normal day of two posts costs roughly $0.10 to $0.20 in Claude usage. Re-running on the same day is safe: a post type already generated that day is skipped.

## Adding places and services

- **Places:** add an entry to [data/locations.json](data/locations.json) with:
  - `id`, `name` and `county`
  - `tier` (1 is used first)
  - a list of `nearby` towns (location posts must mention at least two)
  - `notes`, which the model treats as trusted local context. Keep them to general, checkable facts such as geography, housing, transport and character. Don't put statistics in them.
- **Services:** add to `services` in [data/services.json](data/services.json). `keyword` is the suggested search phrase, where `{audience}` becomes, for example, "roofers". `summary` tells the model what Integrate actually does.
- **Audiences:** add to `audiences`. Set `kind` to `trade` for tradespeople (picked first) or `local-business` for others. `jobs` gives the model concrete examples.
- **Combinations to skip:** add `"service-id:audience-id"` to `excludePairs`.

Order of picking:
- Every tier 1 place gets 3 posts before tier 2 starts, then tier 3, and then the cycle repeats. The round size is `topics.locationRoundSize` in the config.
- Within a round, the least-used place and audience go first.
- Ties are broken by the date, so re-running on the same day picks the same topics.

## Social media (later)

The engine publishes articles only. Posting each article to Integrate's LinkedIn company page is planned, directly through LinkedIn's own API (free, unlike aggregator services), once LinkedIn grants access. Earlier caption and posting code is in git history for reference: commit `34be7ab` has the Ayrshare version, and commit `dd613bc` has the LinkedIn caption writer.

To get access (LinkedIn's review takes about 1 to 2 weeks):
1. At [linkedin.com/developers](https://www.linkedin.com/developers/apps), create an app associated with the **Integrate company page**.
2. Have a page admin verify it.
3. On the app's **Products** tab, request the **Community Management API**. Integrate AI Solutions Limited qualifies as a registered company.

## Secrets

| Secret | Used for |
|---|---|
| `ANTHROPIC_API_KEY` | Writing posts |
| `SITE_URL` | Absolute links. Optional; defaults to `https://www.integrate-tech.co.uk`. |

`GITHUB_TOKEN` is provided by Actions automatically and is used for commits, the review PR and issues.
