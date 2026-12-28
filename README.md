# OliveGameStudio — GitHub Pages migration

A standalone static copy of the six pages recovered from the Squarespace website preview on 28 December 2026. No Squarespace scripts, tracking, hosting, JavaScript framework, or server-side dependencies are required.

## Review locally

Open `docs/index.html` in a browser, or from this directory run:

```bash
python3 -m http.server 8000 --directory docs
```

Then visit http://localhost:8000/. The site works under a GitHub Pages repository subpath as well as at the root of a custom domain.

## Deploy to GitHub Pages

1. Create a repository under your own GitHub account (for example, `olivegamestudio-website`).
2. Commit and push this project's files to the repository's main branch.
3. In the repository's Settings → Pages, choose **Deploy from a branch**, select **main** and **/docs**, and save.
4. Open the GitHub-provided preview URL and check all six routes, especially the privacy policy pages.
5. Once approved, configure your custom domain in the GitHub Pages settings and follow GitHub's instructions for the required DNS records. Do not remove or change mail-related DNS records (MX, SPF, DKIM, DMARC) when migrating the website.

Official deployment documentation: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

No live website, repository, domain, or DNS settings were changed during the migration.

## Pages recovered

| Page | Original path | Published file |
|---|---|---|
| Home | `/` | `docs/index.html` |
| About | `/about` | `docs/about/index.html` |
| Contact | `/contact` | `docs/contact/index.html` |
| Skies of Echelon privacy policy | `/privacypolicyskies` | `docs/privacypolicyskies/index.html` |
| Chroni privacy policy | `/privacypolicychroni` | `docs/privacypolicychroni/index.html` |
| Battle Force 2249 privacy policy | `/privacypolicybf2249` | `docs/privacypolicybf2249/index.html` |

The privacy policy text, effective dates, and contact addresses are unchanged. As on the original site, the policies are not linked in the main navigation, but are available directly at their original paths (static hosting may append a trailing slash). These pages will be publicly reachable when deployed on public GitHub Pages. Review them before publication.

## Migration differences and review

- Artwork and the logo were recovered as captures of the rendered original files. The source asset download area was inaccessible after the Squarespace subscription expired; these are display-resolution JPEG copies rather than the original PNGs. The original Manrope and Poppins font families are included locally with their SIL Open Font Licenses. Check rights to any template-derived artwork before publishing.
- Three developer update videos could not be recovered as standalone MP4 files. Their original thumbnail images, durations, and surrounding text are preserved. Replacing the thumbnails with local video files is straightforward. See the instructions below.
- The old contact page had template placeholders (`email@example.com` and `(555) 555-5555`) and a Squarespace-only submission form. The address was replaced with `support@olivegame.studio`, taken from the Chroni policy. The form opens an email draft rather than transmitting form data to a server. Verify that this is the studio-wide contact address you want to advertise.
- About's original “View services” button pointed to `/services`, which was not one of the recovered pages. It now links to Contact, with the label “Contact us”.
- Original body copy, update dates, Steam community link, and social destinations are preserved. Header navigation is made readable on black; the layout has been adapted to mobile screens. Layout spacing can differ slightly from the original.
- Before publishing, review the claims in the privacy policies against the actual apps. In particular, the Skies of Echelon text states that personal, device and usage data are collected; check whether this reflects the app's current privacy practices and App Store privacy declarations. Migration does not change the policy text.

## Restoring videos

When the original files are available, put them in `docs/assets/videos/` using the names below.

| Development update | File |
|---|---|
| August 2024, 12 seconds | `august-2024.mp4` |
| September 2024, 25 seconds | `september-2024.mp4` |
| October 2024, 28 seconds | `october-2024.mp4` |

In `docs/index.html`, replace the corresponding thumbnail figure with a video element. For example:

```html
<figure class="update-media">
  <video controls preload="metadata" poster="assets/august.jpg">
    <source src="assets/videos/august-2024.mp4" type="video/mp4">
    Your browser does not support video playback.
  </video>
</figure>
```

Do not depend on the old Squarespace video CDN after cancelling the site.

## Structure

- `docs/`: complete publishable website
- `docs/assets/site.css`: responsive layout and visual styles
- `docs/assets/contact.js`: local email draft form (no external service)
- `docs/assets/fonts/`: original-style fonts and license texts
- `docs/assets/*.jpg`: locally recovered original artwork and preview stills

## Apple Watch games

| Game | Game page | Privacy policy |
|---|---|---|
| Tick, Tock, Jump! | `/ticktockjump/` | `/privacypolicyticktockjump/` |
| Impact Defense | `/impactdefense/` | `/privacypolicyimpactdefense/` |

Privacy policies describe the offline gameplay and local data handling in the game repositories reviewed on 28 December 2026. Confirm they match the distributed app builds before using the policy URLs in App Store Connect.
