# Research portfolio changelog — 2026-12-16

## `open-questions/` (new)
- New page "Open Questions": 56 questions in 8 categories, English with Korean (toggle to English only), intro and closing invitation.
- All questions live in `open-questions/questions-data.js`, one line each (`cat`, `en`, `ko`, optional `featured`, `take`, `takeKo`, `origin`). Numbers are counted automatically, so adding, moving or rewording a question is a one-line edit.

## `index.html`
- New section "Questions I could talk about for hours" before the footer, showing the questions marked `featured` in the data file, with links to the full page and email. Added "Open Questions" to the top links.

## `bob-wiki/questions.html`
- Added a pointer to the new Open Questions page; the research questions are unchanged.

# Research portfolio changelog — 2026-12-13

## `index.html`
- Added a one-line research pitch under the internship line.
- CVPR manuscripts now read "Under review at CVPR 2027" (Multi-Dancer Generation, Animal Agent, Animal Motion); section renamed "Manuscripts Under Review".
- Selected Publications split into First-author (AniGauss, WildAni4D, DogRecon) and Co-authored (WACV 2026, Avatar++, SlaBins).
- Replaced the inline metric lines for WildAni4D and DogRecon with links to the existing demo videos; added the AniGauss demo video. Metrics stay on the wiki pages with their table citations.
- WildAni4D [paper] now points to the CVF open-access page.
- Social description date updated.

## Status labels elsewhere
- `internship.html`, `bob-wiki/publications.html`, `bob-wiki/research.html`, `bob-wiki/projects.html`, `research-map/index.html`: CVPR manuscripts marked "Under review at CVPR 2027".

# Research portfolio changelog — 2026-10-13

## CV
- Replaced the canonical CV, the legacy CV alias, and the older image-directory CV with the exact approved two-page PDF. The approved PDF content and design are unchanged.
- Added a descriptive PDF filename used by the portfolio and wiki.

## `bob-wiki/internship.html` (new)
- A compact Summer 2027 research profile with availability, graduation date, current UT Austin appointment, three selected first-author works, industry collaboration summary and evidence links.
- Five contribution themes use two-sentence explanations, expandable to preserve scanning speed and mobile readability. Future directions are distinguished from completed work.

## `bob-wiki/publications.html` (new)
- Six selected publications and four ongoing manuscripts mirror the approved CV inventory; submitted/preparation states are separate from published venues.
- The three first-author works are marked; author lists for unfinished manuscripts are not invented.
- Public papers and genuine code/video links only. SlaBins code is explicitly limited to augmentation. Avatar++ currently uses the approved CV citation instead of an inaccessible paper link.
- Site status labels follow the latest requested concise wording, while the approved PDF retains equivalent longer labels.

## `bob-wiki/index.html`
- Added a prominent research-profile entry point, publications/demos/CV links, venue-qualified Known for entries, current appointment and expected graduation.
- Preserved the public wiki identity and personality content.

## `bob-wiki/projects.html`
- Added actual teasers and playable H264 videos for DogRecon, WildAni4D and AniGauss, with source attribution.
- Added contributions, source-scoped results, industry/applied research, tooling and links to recognition/service.
- WildAni4D uses the currently published `demo1.mp4`; the previously requested MOV is no longer available.
- AniGauss uses a figure from the public workshop PDF; the paper reports qualitative evaluation, so no performance number is fabricated.

## `bob-wiki/research.html`
- Added a dated trajectory and What I built / What it showed / Status / Links for published research.
- Numbers cite exact paper tables and evaluation settings; no universal production or real-world benchmark claims are inferred.
- Retained and dated Origin story / Before DogRecon.

## `index.html` (main portfolio)
- Replaced outdated ongoing-project entries with the four approved manuscript names/statuses.
- Corrected Samsung to WACV submission awaiting decision using the owner's latest explicit update; the approved CV itself is unchanged. Samsung remains an industry collaboration, not an accepted publication.
- Removed obsolete dance submission wording. Sony is a research collaboration, not employment.
- Consolidated DogRecon journal and oral-workshop evidence, removed dead placeholder badges, added internship entry and recognition/teaching links.
- Aligned degree dates with the CV; removed unsupported detailed dates/speed claims.

## Other wiki pages / `research-map/index.html`
- Removed editor instructions, empty example bibliography and incomplete sections from public HTML. Notes are preserved outside the public repository.
- Kept the public/private boundary page and policy; navigation/footer additions only.
- Replaced detailed unpublished proposed components in the map with high-level research direction linked to published evidence.
- Added shared evidence navigation, Open Graph teaser and update date; fixed old LinkedIn spelling.

## Validation
- 496 local file/anchor references checked: zero missing references.
- Approved CV bytes verified identical across all published aliases (SHA-256).
- Chromium desktop 1440×1000 and mobile 390×844: zero wiki horizontal overflow and page errors; primary CV/evidence links above the fold.
- Recruiter path: internship → publications → WildAni4D video (decoded and played) → valid PDF response.
- Six publication entries / four manuscript entries asserted.
- External reference checks: LinkedIn returns anti-automation HTTP 999; two existing UNIST lab URLs return HTTP 403. These are not claimed to be verified accessible. Core research PDFs, project pages and the scan path have working evidence.

Private follow-up questions and removed editing notes are intentionally not included in this public repository.

## Presentation follow-up — 2026-10-13
- Removed repetitive per-claim CV badges and CV-only citation rows. The CV remains a document-download link, not a substitute for independent research evidence.
- Kept genuine paper/project/code/video links and exact table citations for published numerical results.
- Unlinked biographical dates retain their approved text; no research status or approved PDF content changed.
