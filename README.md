# Cobo Butchers — website

Single-page site for Cobo Butchers, Port Soif Road, Castel, Guernsey. Plain HTML, Tailwind CSS 3 (compiled and committed) and a little vanilla JavaScript. No frameworks, no CDNs, every path relative.

```
index.html              the page (sections separated by big comment banners)
thanks.html             shown after the order form is sent (FormSubmit _next)
404.html                not-found page
assets/css/styles.css   compiled Tailwind (do not edit by hand)
assets/js/main.js       header, menu, hero words + swinging tag, counter explorer, lightbox, form
assets/fonts/           self-hosted woff2 files + OFL licences
images/brand/           logo.svg, logo-light.svg (footer), mark.svg (the crossed cleavers)
images/work/            photos, each as name.webp (~1600px) and name-sm.webp (~800px)
images/                 favicons, og-image.jpg (1200×630 share card), site.webmanifest
src/input.css           Tailwind source: @font-face, components, hero/explorer/parcel styles
tailwind.config.js      brand colours (named by role, with where each came from) and fonts
_fb-pack/               the Facebook pack the draft was built from (not published)
_shots/                 screenshots for the team (not published)
```

## Brand

| Name | Hex | Used for |
|---|---|---|
| ink | `#1f1915` | Text, the counter tags, dark bands. The logo's black, warmed slightly. |
| surface | `#f5f3ef` / paper `#fcfbf8` | Page grounds. The shop's white walls and counter fronts. |
| action | `#a3221c` | Only things you click: Call, Place an order, links. Red of the "Xmas orders" banner and the beef. |
| support | `#1d4a36` | Christmas band. Green of the Cobo Butchers sign panel on the shop's Christmas poster. |
| highlight | `#c9a57a` / light `#ecdfcb` / dark `#886748` | Kraft paper, string, cut-chart fills, the parcel. From the wrapping paper on the counter and the banner browns. |

Fonts: **Hepta Slab** (display, variable weight; the hero words move between weights 640 and 900), **Albert Sans** (body), **Gochi Hand** (only on the black counter tags). All OFL, from @fontsource.

Logo: traced to SVG from the Facebook profile picture (same lettering, animals and cleavers, no changes). The four animals and the crossed cleavers are also used as separate shapes in the page.

## Editing

- **Text**: edit `index.html`.
- **Colours / fonts**: `tailwind.config.js`, then `npm install` (once) and `npm run build`.
- **Add a photo**: save `images/work/name.webp` (~1600px wide) and `name-sm.webp` (~800px), then copy one of the gallery buttons in the `FROM THE SHOP` section and add an entry to the `photos` list in `assets/js/main.js` (that list drives the lightbox).
- **Counter explorer**: each animal is a `data-panel` block. Pins are buttons with `--x`/`--y` (dot position as % of the drawing) and `--s` (stem length); `data-cut` links a pin to its shaded region and list items.
- **Hero tag**: photos are the `data-tagimg` images; their captions are the `caps` list in `main.js`.
- **Christmas section**: seasonal. Remove the `CHRISTMAS` block and its nav links in January.

## Going live

- [ ] Client buys their domain in their own name (roughly £10 a year for .com, £30–40 for .gg)
- [ ] Help the client create a free Cloudflare account in their name; connect this repo to Cloudflare Pages on their account (production branch `main`, no build command, output = repo root) and add their domain to the Pages project
- [ ] Swap `https://sarniasites.github.io/cobo-butchers/` for the real domain everywhere: canonical, og tags, JSON-LD, sitemap.xml, robots.txt, the form's `_next`
- [ ] Switch the form from the team's email to the client's (`action` in index.html) and activate FormSubmit
- [ ] Confirm phone (01481 258544) and email (richardr@cwgsy.net); get the client to sign off the product lists
- [ ] Ask for opening hours (the pack doesn't have them, so the site doesn't show any) and whether they deliver (one review mentions a delivery; the site only promises collection)
- [ ] Check the product lists are still current. They are read from the tags in the counter photos.
- [ ] Optional: transfer the repo to the client's own GitHub if they want it

Assumptions and left out: the owner's name isn't confirmed (the email suggests Richard), so buttons say "Call the shop". The cover photo carries another business's watermark and isn't used. The styled leg-of-lamb photo looks like stock and isn't used. Left out: the Whiteway Motors turkey giveaway post, the price on the côte de boeuf tag, follower and review counts. Only one written review exists, so there's no testimonials section.

Source: built from the Facebook pack in `_fb-pack/` (not published on the live site).
