<p align="center">
  <img src="apple-touch-icon.png" width="96" height="96" alt="TwinFlags logo">
</p>

<h1 align="center">twinflags.com</h1>

<p align="center">The TwinFlags website: the Celluloid suite (Screenwriting, Frame and Slate) and Project ManyWays.<br><a href="https://twinflags.com">twinflags.com</a></p>

## Pages

| Path | Page |
|---|---|
| [`/`](https://twinflags.com/) (`index.html`) | Home: overview of TwinFlags and the Celluloid suite |
| [`/celluloid/`](https://twinflags.com/celluloid/) | The Celluloid suite at a glance: the three apps, one screen each, with App Store links |
| [`/suite/`](https://twinflags.com/suite/) | The Celluloid suite in depth: walkthrough, comparison, FAQ and feature requests |
| [`/slate/`](https://twinflags.com/slate/) | Celluloid Slate, coming soon, with the waitlist |
| [`/manyways/`](https://twinflags.com/manyways/) | Project ManyWays, a TwinFlags nonprofit initiative: accessible classroom tools for children with intellectual and developmental disabilities (coming soon) |
| `404.html` | Not-found page |

## Files

- `assets/tf.js`: small runtime that renders each page's template and runs its motion
- `assets/tf-linear.css` (design tokens) and `assets/tf-site.css` (layout and components)
- `assets/*.webp`, `assets/*.mp4`: app screenshots, icons and walkthrough videos
- `assets/og-*.png`: share previews for each page
- `favicon.svg`, `favicon-32.png`, `apple-touch-icon.png`: site icons
- `DESIGN.md`: the design system the site follows
- `CNAME`: custom domain for GitHub Pages; `.nojekyll` serves files as they are

Asset links carry `?v=` cache tags. Bump them when CSS or JS changes so returning visitors get the new files.

## Deploying

The site is static and hosted on GitHub Pages. **Pushing to `main` publishes the live site**, so make changes on a branch and open a pull request.

## Related

- Support and privacy pages: [TwinFlags/celluloid-support](https://github.com/TwinFlags/celluloid-support)
- Apps: [Celluloid](https://github.com/TwinFlags/Celluloid), [Frame](https://github.com/TwinFlags/Frame), [Slate](https://github.com/TwinFlags/Slate)
