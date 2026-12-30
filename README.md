# Literati

A literary magazine built with Next.js, using a free WordPress.com site as its CMS.

## Publishing

Write an ordinary post at your WordPress.com site.

- **Section:** give it the category `journals`, `poetry`, `letters` or `images`.
  Posts without one of these don't appear.
- **Filter tab:** tag it `Personal`, `Travel`, `Academic` or `Science & Technology`.
  Untagged posts count as Personal.
- **Featured:** make the post sticky.
- **Cover:** set a featured image. Without one, a stock photo is used.

Changes show on the site within about a minute.

## Development

```bash
npm install
npm run dev
```

`WPCOM_SITE` sets the WordPress.com site (default `jessyukpokolo.wordpress.com`).
The newsletter form's blog ID is in `components/ui/NewsletterForm.tsx`, so change
both together.

## Not automated

- The contact form opens the visitor's email app.
- Newsletter signups are handled by WordPress.com subscriptions.
- Team members, job openings and policy text are in the code.
