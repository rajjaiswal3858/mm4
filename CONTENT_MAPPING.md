# Marquis Manor — content & media mapping

How the real Marquis Manor content and media were mapped onto the existing Next.js site.
The layout, components, motion (StringTune, WebGL relief and particles) and styling are unchanged.
The copy, imagery, routes and metadata were replaced.

**Sources**

* Content: <https://themarquismanor.com/>: home, `/about-us`, `/company`, `/team`, `/contact`, `/collections`, `/privacy-policy` and the product pages for the featured pieces (retrieved 2 Dec 2026).
* Media: Google Drive folder "Home_Page" (`1WbXT6c4KQFFPjIhYUAdp5KjcBY4Tzs0D`). It is public and contains 16 images and 2 videos, all downloaded and used.
* Media that is not in the Drive comes from the same official site: About-page photography, the Creative Director portrait, the monogram logo and the favicon.

All brand copy lives in [`src/content/marquis.ts`](src/content/marquis.ts), and the policy text lives in [`src/content/privacyPolicy.ts`](src/content/privacyPolicy.ts).
Media is in `public/images/marquis/` and `public/videos/`.

## Image update, 17 Dec 2026

Source: Drive folder "MM Website data": "changes", "products & seenranders" and `scene render.rar`. This section supersedes the image sources named in the tables below.
Collection placement follows the file labels in "Selected seen randers", then the product's collection on themarquismanor.com.

| Place | Drive file | Served size |
| --- | --- | --- |
| Ocean | `MAYOR BED - ocean.png` | 8192×5120 |
| Astronomica | `halo chair.png` | 8192×5120 |
| Jungle Book | `SADDLE CHAIR .png` | 8192×5120 |
| Marquis Sustainable | `THE THRONE BED- Marquis Sustainable.png` | 8192×5120 |
| Circus | `dining render.png` (same scene as before; no Drive render is labelled Circus) | 5400×3300 |
| House of Cards | `DECK OF CARDS.png` | 8192×5120 |
| Mask | `mask sofa.png` | 8192×5120 |
| The Atelier, Expertise › Turnkey | `moon high back chair.png` | 8192×5120 |
| Expertise › Membership | `moon sofa.png` | 8192×5120 |
| Furniture hero | `mask sofa.png`, centre crop at native pixels (mobile: `Cam_1_Arch.jpg`, original file) | 6356×5120 |
| Collections page bedroom | `Option_2_Bed - Copy.jpg`, original file | 2000×2000 |
| Signature Pieces (+3) | `angel center table.JPG`, `wing console.jpg`, `crocodile sofa 1.png` | native pixels |

Scene PNGs are saved as JPEG quality 100, 4:4:4, at native pixels. Lossless WebP took about four times as long to decode and left the gallery blank between slides. New product cards are JPEG quality 100 at native pixels; their cut-outs are lossless WebP. The animated Signature Pieces row uses 800px copies (`row/`), drawn at about 130px, because scaling the full-size files on every frame made it stutter. The WebGL slideshow resamples its textures to at most 4096px.

## Home gallery, 28 Dec 2026

The home gallery (`Places`) now shows all 11 collections, each with its photo from the Drive folder `1-xg-k0_O5duCxYzCOl5U78elZVXuXbIX` (`collections/page/`). This is an exception to "one place per photo" below: the same photo opens the collection's own page. The seven `scenes/*-lounge` / `*-dining` rooms the gallery used before are no longer placed.

## Collection page, 28 Dec 2026

`/collections/<name>` no longer opens with the Drive room render. Its story stands beside the cut-out of its cover piece (`public/catalogue/covers/`, the one on its card on `/collections`). The pieces keep their earlier size (filter at the side, four to a row, same card text). An arrow under the opening glides to the pieces; arrows to the previous and next collection arrive when the visitor scrolls to the end of the pieces. Category pages keep the earlier layout.

## One place per photo, 25 Dec 2026

No photo is used in two places. The rooms in `public/images/marquis/scenes/` come from "scene render (1).rar" (also in Drive), at their full pixel size, re-encoded as WebP (1.15 GB to 128 MB). File names say where they are used:

| Files | Place |
| --- | --- |
| `menu-*` | Header menus (`menuPhoto` in `src/content/marquis.ts`) |
| `category-*` | Top of the category pages (`scene` in `src/lib/categories.ts`: the piece in the photo) |
| the others | Home, About and Contact |

The rooms at the top of the collection pages are still those of the Drive folder (`collections/page/`). Exceptions: the logo, background textures, and a product's own photos, which show in lists and on its page. Exact repeats in product galleries are left out by `npm run catalogue`.

## Collections and products from the live shop, 24 Dec 2026

`npm run catalogue` (`scripts/import-catalogue.mjs`) copies the products of themarquismanor.com, with their text unchanged, into `src/content/catalogue.json` and their original photos into `public/catalogue/`.

| Page | Content |
| --- | --- |
| `/collections` | Cut-outs of the live page's cover photos (`public/catalogue/covers/`, made by hand, not by the script). Ocean uses the 4000px photo of the same Dolphin Chair. |
| `/collections/<name>` | Drive room photo, official story, the pieces and a category filter |
| `/furniture` | One card per main category of the live site; the piece on it is cut out from its live photo (`covers/category-*.webp`, made by hand), and the hover text is that piece's live description |
| `/furniture/<category>` | The pieces of a category or kind, with links to the others (`src/lib/categories.ts`) |
| `/product/<slug>` | Same text and photos as the live product page |

Guests see the pieces on the live site's own guest list; the others need the members code. It is checked on the server (`src/lib/members.ts`). Set the `MEMBERS_CODE` environment variable to change it.

## Collections page redesign, 24 Dec 2026

The page is now a catalogue of cards (`src/components/collections/CollectionsCatalogue.tsx`). Its photos come from the Drive folder `1-xg-k0_O5duCxYzCOl5U78elZVXuXbIX`, one per collection, matched by file name ("Angle collection" = Angel).
They are WebP copies, at most 4096px wide, in `public/images/marquis/collections/page/`. The header menu and the home gallery use them too. In the gallery, Angel took the place of Mask, which has no render in that folder.

## Collections page, 23 Dec 2026

The page lists the 11 collections of themarquismanor.com/collections, in that order, with the full official text. Mask is not one of them.
New photos come from `scene render.rar`. Each shows a piece that the official shop tags with that collection.

| Collection | Render |
| --- | --- |
| Accessories | `step console .png` |
| Angel | `WING CHAIR.png` |
| Bagicha | `lotus center table.png` |
| Metamorphosis | `bent chair.png` |
| Misr | `MISR BED.png` |

## Routes

| Old (Obsidian Assembly) | New | Official site equivalent |
| --- | --- | --- |
| `/` | `/` | Home |
| `/places` | `/collections` | Collections |
| `/objects` | `/furniture` | Featured products / categories |
| `/people` | `/team` | Our Team |
| `/about` | `/about` | About Us + Company |
| — (menu text only) | `/contact` (new, policy-article layout) | Contact |
| `/imagine-possible-policy` | `/privacy-policy` | Privacy Policy |

Old paths, plus the official `/about-us` and `/company`, permanently redirect to the new routes (`next.config.mjs`).

## Global

| Element | Content | Media |
| --- | --- | --- |
| Logo (header, footer, page transition) | "The Marquis Manor" + "Luxury Furniture Group" (tagline from the official logo) | — |
| Bottom badge | "MARQUIS MANOR" wordmark (sprite symbol `#ip`) | — |
| Header | Collections · Categories · Enquire Now · Menu | — |
| Menu | Home, Collections, Categories, About, Contact, Team | Rossie Chair cut-out |
| Header menus | Collections (all 11) and Categories (Chairs, Table, Bar, Bed, Console, Sofa, with kinds of chair and table), as on themarquismanor.com. `CATEGORIES` in `src/content/marquis.ts`, `src/components/layout/HeaderNav.tsx` | Collection renders, product cut-outs, bar and bedroom interiors |
| Appointment form (popup + home section) | Official "Book An Appointment" form: name, email, phone, city, requirements | admission textures (kept) |
| Form submit | Validated, then opens the visitor's e-mail app addressed to Info@marquismanor.com with the request filled in (the site has no server; `src/lib/enquiry.ts`) | — |
| Footer | Social links (Instagram, Facebook, Pinterest, X, Threads, YouTube, LinkedIn), e-mail, phone, Privacy Policy, "Marquis Manor Promise" text | MM monogram, Rossie Chair cut-out |
| Metadata | Official title/description, OG image = Ocean collection interior | favicon / touch icons from the official icon |
| Cookie settings | contact e-mail Info@marquismanor.com | — |

## Home

| Section (component) | Content | Media |
| --- | --- | --- |
| Hero (`Welcome`) | "The Art of Luxury" / "Designing & Crafting Luxury Furniture" (official hero), "Experience by Appointment", Book Appointment | **Wing Console** cut-out with spotlight (from Drive `wing console animation.mp4`), Ocean interior card, Egg Center Table card |
| Collections gallery (`Places`) | "Explore Collections", "Grandeur. Artistry. Effortless Panache." (official), 7 collections | Drive: `Cam_1_Arch` (Ocean), `Cam_2_Arch` (Astronomica), `WhatsApp-Image…` (Jungle Book), `Bar-Area-Copy-1` (Marquis Sustainable), `Interior_Cam_1_Dining_Update` (Circus), `bed-room-scene-1` (House of Cards), `living-room-scene-15` (Mask). Each pairing follows the official home page. |
| Beyond the Showroom (`PlacesAfter`) | Company page: "moved beyond the conventional showroom model…", 11 collections, experience centre, "Book a Tour" | Egg Center Table cut-out |
| Signature Pieces card stack (`Objects`) | Earth Sofa, Egg Center Table, Rossie Chair, Butterfly Center Table; craftsmanship and customisation text | Drive: `sofa-2-scaled`, `Egg-Center-Table--scaled`, `chair-option-2_1-1`, `BUTTERFLY-CENTER-TABLE…` |
| The Atelier (`Connection`) | About page: Craftsmanship paragraphs | Drive `12.jpg` (living room), Rossie Chair cut-out |
| Expertise slider (`Updates`) | Bespoke Furniture Design & Manufacturing, Turnkey Luxury Interiors, Made to Order, Experience Center (by appointment), Membership | site: designer sketching, craftsmen, experience-centre building; Drive: `12.jpg`, `Cam_2_Arch` |
| Creative Minds (`People`) | Team page intro | site: craftsmen photo (arch) |
| Enquiry (`Admission`) | Appointment form | textures (kept) |

## Collections (`/collections`)

Redesigned 22 Dec 2026. Components: `src/components/collections/`.

| Section | Content | Media |
| --- | --- | --- |
| Index | "Collections" and the 7 collection names with their moods; each jumps to its section | the 7 collection interiors |
| One section per collection | name, mood, official description, enquiry button (names the collection in the form), link to the next one | the interior; Crocodile Sofa (Ocean), Egg Center Table (Jungle Book), Earth Sofa (Marquis Sustainable) |
| From Angel and Bagicha | Wing Console, Angel Center Table, Butterfly Center Table | cut-outs |
| Invitation | "Book an appointment to view our luxury catalogue" | none |

## Furniture (`/furniture`)

Redesigned 23 Dec 2026. Components: `src/components/furniture/`.

| Section | Content | Media |
| --- | --- | --- |
| Opening | "Signature Pieces", in-house text | Mask collection interior |
| The pieces | all 9 pieces from `PRODUCTS` with collection, size, materials and an enquiry link (names the piece in the form); filter by type | product cut-outs, or the card photo when there is no cut-out |
| Craft | About page Craftsmanship text, customisation text | `studio/craftsmen.webp` |
| Invitation | Company page "Promise" text | none |

## Team (`/team`)

| Section | Content | Media |
| --- | --- | --- |
| Welcome | "Meet the Creative Minds…" | site: designer sketching |
| About | in-house studio text | Rossie Chair spotlight cut-out |
| **Team list (new section)** | Shruti Sodhi, Shreya, Rahul, Raju, Yash, Aayush Singh with roles and bios; six studio strengths | — |
| CTA | "We don't just design spaces — we curate experiences." | MM monogram |

## About (`/about`)

| Section | Content | Media |
| --- | --- | --- |
| Welcome | "The Marquis Manor" | Earth Sofa cut-out |
| Brief | About page "Journey"; title ring "Grandeur. Artistry. Effortless Panache."; "expand across Australia" | Egg Center Table cut-out, map texture (kept) |
| Operates | Company page "Our Vision" | — |

**Update, 22 Dec 2026:** `/about` is now "Chronicle of Craft": a three-step timeline with the desk globe, then the official Journey, Inspiration and Craftsmanship texts in full (`ABOUT` in `marquis.ts`). The table above describes the previous version.

## Contact (`/contact`) and Privacy Policy (`/privacy-policy`)

The Contact page ("Marquis Manor Concierge") has three photo cards (Experience Centre, Jungle Book Collection, Rossie Chair), an enquiry form (opens the visitor's e-mail app), e-mail, phone, the New Delhi and Dubai offices, social links and a link bar. Copy: `CONCIERGE` in `marquis.ts`. The card photos in `public/images/marquis/contact/` are crops of the site's own photos.
The Privacy Policy page has the full official policy text.

## Decorative design assets kept

These are neutral textures that are not Obsidian Assembly content: the black-marble relief (`home/stone-wall.webp`), the silk and marble/sand backgrounds (`*/w-bg.webp`, `main/admission-*.webp`), the map engraving (`home/figure-map.webp`), the fade masks, the carousel backdrop (`objects/sequence-stone.webp`) and the SVG paths.

## Not available / caveats

* **Wing Console, Rossie Chair, Step Console** product pages are members-only on the official site, so they show only their name and category.
* **Step Console** (Drive `blue-console-1.webp`) has a slatted backdrop baked into the render, so it can't be cut out cleanly. The studio render is in `public/images/marquis/products/` but isn't placed on a page. **Buckle Center Table** has a cut-out-unfriendly reflective floor; its render is also available but not placed.
* The official site has no Mask collection page. Its text comes from the home page.
* Official spelling inconsistencies ("Marquise Manor", "themarquisemanor.com") were normalised to "Marquis Manor" and themarquismanor.com.

## Contact page additions, 25 Dec 2026

The Google map and the two floating buttons (Quick Enquiry Form; Enquiry Now, WhatsApp +91 92114 99882) come from themarquismanor.com/contact. `CONTACT.map` and `CONTACT.whatsapp` in `src/content/marquis.ts`, `src/components/contact/QuickEnquiry.tsx`.

The three photo cards beside the contact form were replaced by a line-drawn chair (`src/components/contact/ConciergeSketch.tsx`; words: `CONCIERGE.sketch`).

About page opening: the stepped timeline and globe were replaced by a turning dial (`src/components/about/AboutDial.tsx`); same words and photos, from `ABOUT` in `src/content/marquis.ts`. `AboutLedger.tsx` is no longer used.

About page opening, final version: three drawing sheets (`src/components/about/AboutPlates.tsx`). Words and photos (`plate` in `ABOUT`, `public/images/marquis/about/`) come from the mockups the owner supplied, not from themarquismanor.com. `AboutDial.tsx` is no longer used.
