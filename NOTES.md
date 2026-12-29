# Gaurav Bhati Portfolio — Build Notes (`NOTES.md`)

Reference architecture: `AnniiGCP/Aniket-Portfolio` (Next.js 15 App Router, TypeScript, Tailwind CSS v4, Radix UI, Motion, CMDK, MDX).
Goal: Same folder structure, exact same file names & features, customized with **Gaurav Bhati's** resume data.

---

## Milestone Progress

- [x] **Milestone 1:** Project Setup & Global Styles
- [x] **Milestone 2:** Core Utilities, Layout Shell & UI Primitives (`src/lib/*`, `src/components/ui/*`, `layout.tsx`, `site-header.tsx`, `site-footer.tsx`, `theme-*`)
- [x] **Milestone 3:** Resume-Driven Config & Data Layer (`src/config/*`, `src/data/*`)
- [x] **Milestone 4:** Home Page Landing Sections (`src/components/landing/*`, `src/app/page.tsx`)
- [x] **Milestone 5:** Inner Pages & MDX Case Studies (`/about`, `/projects`, `/work`, `/achievements`, `/resume`, `/blog`, `/books`, `/favourites`, `/movies`, `content/projects/*.mdx`)
- [x] **Milestone 6:** Interactive Extras & APIs (`command-menu.tsx`, `cursor-pet.tsx`, `/api/github/contributions`, `/api/visitors`, `/api/spotify/now-playing`)
- [x] **Milestone 7:** SEO, Assets & Vercel Deploy (`robots.ts`, `sitemap.ts`, `person-json-ld.tsx`, `metadata.ts`, final `lint` & `build`)

---

## Milestone 1 — Files Created & Explanation

| File | Kya kaam karti hai | Key Points (Interview / Viva ke liye) |
|---|---|---|
| `.gitignore` | Git ko batati hai kaunse folders/files commit nahi karne | `node_modules`, `.next`, `.env*` (secrets leak na hon), par `!.env.example` ko allow kiya |
| `.env.example` | Team/deploy ke liye environment variables ka template | `GITHUB_TOKEN`, `NEXT_PUBLIC_SITE_URL`, Upstash Redis keys, optional GA/GTM IDs — isme real secret kabhi nahi daalte |
| `package.json` | Project metadata, scripts (`dev`, `build`, `start`, `lint`) & dependencies | Next.js `15.5.2`, React `19.1.1`, Tailwind CSS `4.1.12`, `motion`, `cmdk`, `next-mdx-remote`, `next-themes`, Radix UI (`collapsible`, `slot`, `tooltip`), `lucide-react`, `@phosphor-icons/react` |
| `tsconfig.json` | TypeScript compiler rules | `strict: true` (bugs jaldi pakadne ke liye), `@/*` path alias -> `./src/*` (taaki `../../` ke badle `@/components/...` likh sakein) |
| `next.config.ts` | Next.js build, performance & image config | `optimizePackageImports` bundle chhota rakhta hai; `images.formats: ["image/avif", "image/webp"]` aur `remotePatterns` Spotify, OpenLibrary, TMDB, GitHub avatars ke external images allow karte hain |
| `postcss.config.mjs` | CSS processor plugin config | Tailwind CSS v4 PostCSS plugin (`@tailwindcss/postcss`) ko load karta hai |
| `eslint.config.mjs` | Code quality & linting rules | ESLint 9 flat config + `FlatCompat` ke through `next/core-web-vitals` aur `next/typescript` enable |
| `src/app/globals.css` | Global theme variables, animations & custom UI classes | Tailwind v4 `@import "tailwindcss"`, `@custom-variant dark` class-based dark mode, `oklch()` color tokens (light + `.dark`), `.bg-green-grid` graph-paper background, `.corner-frame` brackets, `.glass-header` / `.glass-nav` glassmorphism, `.vinyl-disc` & `.music-player*` waveform player, `#pixel-zzz` cursor pet styles, `.achievement-gallery` masonry layout, `.scroll-reveal-*` fade-in animation |

> **Note:** `src/app/globals.css` mein `prefers-reduced-motion` media query bhi hai — accessibility ke liye agar user ke OS mein animations off hon toh transitions/animations stop ho jaati hain.

---

## Milestone 2 — Files Created & Explanation

| File | Kya kaam karti hai | Key Points (Interview / Viva ke liye) |
|---|---|---|
| `src/lib/utils.ts` | `cn()` helper banata hai | `clsx` (conditional classes) + `tailwind-merge` (conflicting Tailwind classes merge karta hai) |
| `src/lib/theme-click-sound.ts` | Theme toggle pe subtle mechanical click sound | Web Audio API (`AudioContext` + `OscillatorNode`) — koi `.mp3` file download nahi hoti |
| `src/lib/ordinal.ts` | `1st`, `2nd`, `3rd`, `4th` suffix calculator | Visitor counter ke liye (`11/12/13` special edge case handle karta hai) |
| `src/lib/tech-icons.ts` | Tech name → icon path / SimpleIcons slug map | Gaurav ka full stack added: `C++`, `MySQL`, `Vite`, `React Router`, `Axios`, `Recharts`, `Hibernate`, `Maven`, `Groq API`, `Android`, `Kotlin`, `LeetCode`, `CodeChef`, `Codeforces` |
| `src/lib/analytics.ts` | Type-safe GA4 / GTM event tracker | Hardcoded reference IDs hata ke `""` default rakha hai taaki tera traffic kisi aur ke GA mein na jaaye |
| `src/components/ui/button.tsx` | Reusable Button component | `class-variance-authority` (`cva`) se variants (`default`, `outline`, `ghost`) + Radix `Slot` (`asChild` prop) |
| `src/components/ui/collapsible.tsx` | Expand/collapse wrapper | Radix UI Collapsible re-export (experience bullets toggle ke liye) |
| `src/components/ui/liquid-gradient.tsx` | Animated SVG radial gradient | `motion/react` + React 19 `useId()` sanitized for SVG `url(#...)` |
| `src/components/ui/github-button.tsx` | Glowing footer GitHub button | Hover pe GitHub logo → golden Star morph; default link `https://github.com/Gaurbhati9310-ui` |
| `src/components/ui/liquid-glass.tsx` | Glassmorphism card primitive | `backdrop-filter: blur(...) saturate(1.4)` + mobile bottom nav pill |
| `src/components/ui/tech-icon-pill.tsx` | `TechIconPill` (tooltip icon) & `TechBadge` | Local SVG ya `cdn.simpleicons.org` load karta hai |
| `src/components/ui/tooltip.tsx` | Accessible hover tooltip | Radix Tooltip wrapper (`TooltipProvider` root layout mein mounted) |
| `src/components/container.tsx` | Centered page container | `max-w-(--portfolio-content-width)` CSS variable grid width se align karta hai |
| `src/components/section-heading.tsx` | Consistent section `<h2>` heading | Normal aur `uppercase` tracking variant |
| `src/components/theme-provider.tsx` | Dark/Light mode context | `next-themes` client wrapper (`layout.tsx` Server Component rahe isliye alag file) |
| `src/components/theme-toggle.tsx` | Sun/Moon toggle button | `mounted` state guard hydration mismatch bachata hai |
| `src/components/scroll-reveal.tsx` | Scroll reveal hook component | Reference repo ki tarah lightweight client component (placeholder for scroll effects) |
| `src/components/highlighted-text.tsx` | `**bold**` ko violet highlight mein render karta hai | Bio/about text ko clean markdown syntax se style karne ke liye |
| `src/components/site-header.tsx` | Sticky glass navbar + mobile floating pill | Brand initials `GB`, desktop nav + `More` dropdown, `⌘K` search trigger, theme toggle |
| `src/components/site-footer.tsx` | Footer with copyright & social links | `© 2026 Gaurav Bhati`, GitHub button (`Gaurbhati9310-ui`), LeetCode, LinkedIn, Email (`gaurbhati9310@gmail.com`) |
| `src/app/layout.tsx` | Root HTML shell, fonts & global providers | `Geist` + `Geist_Mono` (`next/font/google`), `defaultTheme="dark"`, `TooltipProvider`, Vercel Analytics & SpeedInsights *(connects to Milestone 3, 6 & 7 files)* |
| `src/app/not-found.tsx` | Custom 404 page | `noindex, nofollow` SEO meta + Home button |

> **Confirmed Details:** Email = `gaurbhati9310@gmail.com` · Site URL = `https://gauravbhati.dev`
> **Note:** `layout.tsx` & `site-header.tsx` abhi Milestone 3 (`src/config/navigation.ts`, `meta.ts`), Milestone 6 (`command-menu.tsx`, `cursor-pet.tsx`) aur Milestone 7 (`person-json-ld.tsx`, `google-analytics.tsx`) ko import karte hain — final `npm run build` Milestone 7 pe verify hoga (zero fake throwaway stubs).

---

## Milestone 3 — Files Created & Explanation (18 / 18)

| File | Kya kaam karti hai | Key Points (Interview / Viva ke liye) |
|---|---|---|
| `src/config/hero.ts` | Name, email, bio, avatar, timezone & social links | `Gaurav Bhati`, `gaurbhati9310@gmail.com`, `Greater Noida`, `Asia/Kolkata`, X handle placeholder (`cal.com` skipped) |
| `src/config/meta.ts` | Global SEO metadata config | Title, description, `https://gauravbhati.dev`, GitHub username `Gaurbhati9310-ui`, OG image path |
| `src/config/about.ts` | `/about` page narrative, traits, principles & hobbies | GL Bajaj 8.76 CGPA, internships, hackathons, **Beyond the code** (reading, traveling, music, chess, running, writing books, movies) |
| `src/config/education.ts` | Education history & skill badges | B.Tech CSE (Sep 2024–2028, 8.76 CGPA) + Class XII (2022, 84.4%) |
| `src/config/experience.ts` | Work & virtual simulation timeline | Unified Mentor, YuvaIntern, 1M1B Bootcamp, Tata Group / Forage |
| `src/config/projects.ts` | 5 portfolio projects + tech stack + links | VitalSense (SIH26-26133 + APK releases), EntreSkill Hub (live), NagarSeva (live), webPulse (deploy TODO), AstroVision (deploy TODO) |
| `src/config/achievements.ts` | Awards, SIH selection, DSA & certifications | SIH 2026 college selection, Aalgorix AR/VR Team Leader, LeetCode 412+ / CodeChef / Codeforces, Google / Cisco / NASSCOM AI certs |
| `src/config/tech-stack.ts` | Home page icon grid list | Languages, Frontend, Backend, Databases, Tools/AI & Coding Profiles |
| `src/config/navigation.ts` | Header, More dropdown, Footer & `⌘K` Command items | Sab routes + LinkedIn, GitHub, LeetCode, CodeChef, Codeforces, live project links |
| `src/config/books.ts` | `/books` reading list | A Thousand Splendid Suns, Never Lie, The Alchemist, A Good Girl's Guide to Murder |
| `src/config/favourites.ts` | `/favourites` movies & series | Frankenstein (2025), Game of Thrones, When Life Gives You Tangerines |
| `src/config/spotify.ts` | Vinyl music player track metadata | Moonlight — Harnoor (`https://open.spotify.com/track/1WQYMD3P6vndxvVCtft1DW`, `public/assets/moonlight.mp3` baad mein daalna hai) |
| `src/config/pet.ts` | Cursor pet config | Name = **`Litchi`**, wake text = `"Wake up Litchi"`, navbar spawn point |
| `src/config/quote.ts` | Default quote + hero rotating titles | Bhagavad Gita quote + 8 custom rotating titles |
| `src/config/resume.ts` | Resume PDF & preview paths | `/assets/gaurav-resume.pdf` & `/assets/gaurav-resume-page.png` |
| `src/config/sections.ts` | Home page personal cards config | Books & Favourites links |
| `src/data/bhagavadGitaQuotes.ts` | Typed array of 201 Gita teachings | TypeScript `GitaQuote` interface + data |
| `src/data/bhagavadGitaQuotes.js` | JS copy of 201 Gita teachings | Exact reference repo parity |

> **TODO Placeholders to replace later:**
> - Deployed live URLs for `webPulse` and `AstroVision` in `projects.ts` (currently commented out so no dead links show)
> - Optional: Delete unused reference leftovers (`public/assets/allegion-logo.png`, `public/assets/avatar.png`, `public/assets/avatar-smile.png`) if not needed
> - Optional: Add your own blog posts in `content/blog/<slug>.mdx` (currently `public/assets/blogs/` has 2 cover images from reference)

---

## Milestone 4 — Files Created & Explanation (21 / 21)

| File | Kya kaam karti hai | Key Points (Interview / Viva ke liye) |
|---|---|---|
| `src/lib/github.ts` | GitHub GraphQL API client | `Gaurbhati9310-ui` contributions fetch karta hai (`revalidate: 1800` = 30 min ISR cache) |
| `src/lib/gita-quote-session.ts` | Per-session unique Gita quote selector | `sessionStorage` same quote rakhta hai tab refresh pe; `localStorage` repeat avoid karta hai |
| `src/components/profile-avatar.tsx` | Circular profile portrait | `next/image` `priority` loading + hover scale |
| `src/components/landing/hero.tsx` | Hero section (banner slideshow, avatar, SealCheck, CTAs, socials, music) | 7s dual banner crossfade; `calendarUrl` empty hone pe `"Book a call"` ke badle `"View Resume"` CTA dikhata hai |
| `src/components/landing/rotating-title.tsx` | Animated role switcher | Har 3s pe fade + blur + translateY transition (`rotatingTitles`) |
| `src/components/landing/timezone-widget.tsx` | Visitor vs IST live clock | `Intl.DateTimeFormat` timezone offset compare karta hai; hidden tab pe skip karta hai |
| `src/components/landing/tech-stack-section.tsx` | Dashed icon pill grid | Local SVG ya `cdn.simpleicons.org` with Radix tooltip |
| `src/components/landing/lazy-tech-stack.tsx` | Viewport-lazy wrapper | `IntersectionObserver` + `next/dynamic` (reference parity) |
| `src/components/landing/spotify-last-played.tsx` | Spinning vinyl + green waveform player | CSS `.vinyl-disc` + `.music-player--playing`, `/api/spotify/now-playing` poll every 20s, dynamic `Moonlight — Harnoor` controls |
| `src/components/landing/experience-section.tsx` | Collapsible experience list | Smooth CSS `grid-rows-[0fr/1fr]` accordion |
| `src/components/landing/featured-experience-section.tsx` | Home page featured experience + achievement | **Unified Mentor** + **SIH 2026 (VitalSense)**; icon fallback jab logo image na ho |
| `src/components/landing/featured-projects.tsx` | Home page top 2 projects | **VitalSense (SehatSetu)** + **EntreSkill Hub** |
| `src/components/landing/featured-story-section.tsx` | Empty reserved slot (reference repo parity) | `export {};` taaki `isolatedModules` error na aaye |
| `src/components/landing/achievement-card.tsx` | Glassmorphic achievement card | Optional photo + Radix Collapsible details |
| `src/components/landing/achievements-section.tsx` | Achievements list wrapper | Optional `limit` aur `"View all"` link |
| `src/components/landing/blog-preview.tsx` | Recent blog posts preview | Async Server Component reading MDX via `getBlogPosts()` |
| `src/components/landing/github-contributions.tsx` | Server wrapper for GitHub grid | `fetchGitHubContributions("2026")` call karke client ko pass karta hai |
| `src/components/landing/github-contributions-client.tsx` | Interactive 52-week contribution heatmap | Single shared tooltip state (364 Radix instances avoid karta hai → fast DOM!) |
| `src/components/landing/link-card-section.tsx` | Reusable glass link card list | Books & Favourites links ke liye |
| `src/components/landing/quote-visitor-card.tsx` | Dynamic Gita quote + live visitor counter | `POST /api/visitors` + `sessionStorage` cache taaki ek session mein 1 hi baar count badhe |
| `src/app/page.tsx` | Home page assembly | `<Suspense>` boundary GitHub grid ke around streaming SSR ke liye |

---

## Milestone 5 — Files Created & Explanation (25 / 25)

| File | Kya kaam karti hai | Key Points (Interview / Viva ke liye) |
|---|---|---|
| `src/lib/mdx.ts` | Reads `content/blog/*.mdx` & `content/projects/*.mdx` | `fs/promises` + `gray-matter` frontmatter parser; date-wise descending sort |
| `src/components/mdx-content.tsx` | Server-side MDX renderer | `next-mdx-remote/rsc` + `remark-gfm` (tables, checklists support!) |
| `src/components/projects-grid.tsx` | Responsive 2-column project grid + `ProjectCard` | Cover image/gradient fallback, Live/GitHub icons, `TechIconPill`, `"View Details"` |
| `src/components/achievement-gallery.tsx` | CSS column masonry photo gallery | Native `<img>` keeps natural aspect ratios |
| `src/components/achievement-photo.tsx` | Achievement photo with graceful fallback | `onError` → trophy placeholder (`"Photo coming soon"`) |
| `src/components/blog-cover.tsx` | Blog post cover wrapper | Image ya first-letter gradient card |
| `src/components/media-cover-card.tsx` | 2:3 book/movie poster card | Hover overlay revealing title + author/subtitle + `onError` fallback |
| `src/components/media-cover-grid.tsx` | 2/3/4 column responsive poster grid | Reused by `/books` & `/favourites` |
| `src/app/about/page.tsx` | Personal story, traits, principles, hobbies & connect | `HighlightedText` `**bold**` violet spans |
| `src/app/achievements/page.tsx` | All achievements with photos & detail links | Uses `AchievementCard` |
| `src/app/achievements/[slug]/page.tsx` | Dynamic SSG achievement detail + gallery | `generateStaticParams()` pre-renders all slugs |
| `src/app/blog/page.tsx` | Blog index page | Graceful `"Coming Soon"` state jab tak blog posts na hon |
| `src/app/blog/[slug]/page.tsx` | Dynamic SSG blog post page | `generateStaticParams()` + `MdxContent` |
| `src/app/books/page.tsx` | Books grid page | Gaurav ki 4 favourite books |
| `src/app/favourites/page.tsx` | Movies + Series & K-Drama grid page | Frankenstein (2025), Game of Thrones, When Life Gives You Tangerines |
| `src/app/movies/page.tsx` | Legacy route redirect | Next.js `redirect("/favourites")` |
| `src/app/projects/page.tsx` | All 5 projects showcase | `ProjectsGrid` |
| `src/app/projects/[slug]/page.tsx` | Dynamic SSG project case study page | `BreadcrumbList` + `SoftwareApplication` JSON-LD + `MdxContent` |
| `src/app/resume/page.tsx` | Interactive browser PDF viewer + download | `iframe` `#view=FitH` + `Gaurav_Bhati_Resume.pdf` download |
| `src/app/work/page.tsx` | Work timeline + **Education** cards | `ExperienceSection` + `src/config/education.ts` (8.76 CGPA & 84.4%) |
| `content/projects/vitalsense.mdx` | VitalSense SIH 2026 writeup | 4-in-1 roles, Room outbox, ML Kit OCR, APK releases |
| `content/projects/entreskill-hub.mdx` | EntreSkill Hub writeup | Unified Mentor internship, Next.js + Express + MongoDB |
| `content/projects/nagarseva.mdx` | NagarSeva writeup | Spring Boot + PostgreSQL + Groq API / Llama 3.3 |
| `content/projects/webpulse.mdx` | webPulse writeup | Scrape-Verse 2026, Bright Data self-healing loop + API table |
| `content/projects/astrovision.mdx` | AstroVision writeup | Unity + Vuforia (QCAR) + C# AR app |

---

## Milestone 6 — Files Created & Explanation (7 code/data + 7 `oneko` assets)

| File | Kya kaam karti hai | Key Points (Interview / Viva ke liye) |
|---|---|---|
| `src/components/command-menu.tsx` | Global `⌘K` / `Ctrl+K` search palette | `cmdk` dialog, listens to both keyboard shortcut & `"open-command-menu"` CustomEvent |
| `src/components/cursor-pet.tsx` | Loads **Litchi** cursor pet script | `next/script` `afterInteractive`; passes `data-name="Litchi"`, `data-wake-text="Wake up Litchi"`, sprites |
| `public/oneko/*` (7 files) | Sprite sheets & `oneko.js` engine | `cat.png`, `pixel-cat-sleep.png`, `oneko.js`, `oneko.gif`, `mowgli-sleep.png`, `pixel-sleep.png`, `puppy.png` |
| `src/lib/visitor-store.ts` | Persistent visitor count backend | Upstash Redis REST (`fetch`, zero extra SDK) → Vercel `/tmp` → `data/visitors.json` fallback chain; starts cleanly at `0` |
| `data/visitors.json` | Local dev visitor counter store | Initial `{ "count": 0 }` |
| `src/app/api/github/contributions/route.ts` | `GET /api/github/contributions?year=...` | Server proxy around `fetchGitHubContributions` with `s-maxage=1800` cache |
| `src/app/api/visitors/route.ts` | `GET` & `POST /api/visitors` | Read / increment visitor count cleanly (`no-store` on POST) |
| `src/app/api/spotify/now-playing/route.ts` | `GET /api/spotify/now-playing` | Spotify OAuth refresh token flow; gracefully falls back to `Moonlight — Harnoor` without env keys |

---

## Milestone 7 — Files Created & Explanation

| File | Kya kaam karti hai | Key Points (Interview / Viva ke liye) |
|---|---|---|
| `src/lib/metadata.ts` | Per-page SEO metadata builder | Canonical URL, OpenGraph (`en_IN`) & Twitter Card (skips empty `twitterHandle`) |
| `src/components/person-json-ld.tsx` | Schema.org JSON-LD (`Person` + `WebSite`) | Google Rich Results ke liye — GL Bajaj, Greater Noida, GitHub, LinkedIn, LeetCode, CodeChef, Codeforces |
| `src/components/google-analytics.tsx` | Conditional GA4 + GTM loader | Only renders jab `.env` mein `NEXT_PUBLIC_GA_MEASUREMENT_ID` set ho |
| `src/app/robots.ts` | Auto-generated `/robots.txt` | Allows crawling except `/api/`, points to `/sitemap.xml` |
| `src/app/sitemap.ts` | Auto-generated `/sitemap.xml` | Static pages + dynamic SSG project, achievement & blog slugs |
| `public/assets/icons/*.svg` | Standard tech stack logo SVGs | Local icons fast load hote hain + offline safe |
| `README.md` | Portfolio documentation | Features, scripts, setup & deploy instructions |

> **Final Build Verification (Passed):**
> - `npm run lint` → `✔ No ESLint warnings or errors` (`exit 0`)
> - `npm run build` → `✓ Compiled successfully in 18.0s`, `24/24` routes statically/SSG generated (`exit 0`)
> - Expected note: `GitHub GraphQL failed with status 403` build ke waqt sirf isliye aaya kyunki `.env.local` mein `GITHUB_TOKEN` abhi set nahi hai — token daalte hi live heatmap load ho jayega!

---

## Assets Checklist (Wired & Verified)

- [x] `public/assets/avatar.jpeg` (profile portrait + favicon)
- [x] `public/assets/banner-corkboard.jpg`, `gods-plan-banner.jpeg`, `Gaurav-header.jpeg` (3 hero banners)
- [x] `public/assets/og-image.jpeg` (custom emerald-neon OG card)
- [x] `public/assets/Gaurav_ATS_friendly_resume.pdf` (resume PDF viewer & download)
- [x] `public/assets/moonlight-cover.jpeg` & `public/assets/moonlight.mpeg` (ID3 MP3 audio — `<source type="audio/mpeg" />`)
- [x] `public/assets/projects/` — `vitalsense.jpeg`, `entreskill hub.png`, `Nagarseva.png`, `webPulse AI.png`, `AstroVision  Horoscope.png` (exact double space)
- [x] `public/assets/achievements/` — all 5 photos wired (`mycoding-workstation.jpg`, `AR_VR bootcamp certificate.jpg`, `AI Essentials Specialization.jpg`, `1M1B_AI_certificate.jpg`, `GenAI Powered Data Analytics Job Simulation, Tata.jpg`)
- [x] `public/assets/books/` — all 4 covers wired (`A Thousand Splendid Sons.jpg`, `Never Lie.jpg`, `The Alchemist.jpg`, `Good girl guide to murder.jpg`)
- [x] `public/assets/favourite/` — all 3 posters wired (`Frankenstein 2025.jpg`, `Game of thrones.jpg`, `Kdrama_ When Life Gives You Tangerines.jpg`)
- [ ] Optional: `src/app/icon.png` & `src/app/apple-icon.png` (currently using `/assets/avatar.jpeg`)
- [ ] Optional: Blog MDX files in `content/blog/*.mdx` (images present in `public/assets/blogs/`)
