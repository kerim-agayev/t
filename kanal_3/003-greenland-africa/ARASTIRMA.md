# Research: Greenland vs Africa (channel 3, row #51)

Status: second pass + calculations + independent check done (2026-12-03). Waiting for user approval.
Working title (row #51, score 94): "Greenland Looks as Big as Africa. Africa Is 14 Times Bigger" — re-score with `video-basligi` after this research.

Levels: P = primary (official body / own document), R = reference work, N = news, S = secondary/encyclopedia, C = our calculation.

## Core facts

| # | Claim | Source (read unless marked) | Level | Status |
|---|---|---|---|---|
| 1 | Africa is about 14 times larger than Greenland; on Mercator Greenland "can look roughly comparable in size to Africa" | [UN News, 4 Sep 2026](https://news.un.org/en/story/2026/09/1168284): "Greenland for instance can look roughly comparable in size to Africa, even though Africa is about 14 times larger." | N (UN's own news service) | checked |
| 1b | Same ratio | [Wikipedia, Mercator projection](https://en.wikipedia.org/wiki/Mercator_projection): "Greenland appears the same size as Africa, when in reality Africa's area is 14 times as large."; [Wolfram](https://www.wolfram.com/language/11/geo-computation/area-distortion-by-a-projection.html): "The area of Africa is more than 14 times larger than the area of Greenland." | S, R | checked |
| 2 | Africa area about 30.3 million km² (11.7 million sq mi) | [Al Jazeera, 5 Sep 2026](https://aljazeera.com/news/2026/9/5/how-big-is-africa-really-why-the-un-voted-to-change-the-world-map); Britannica 30,365,000 km² and Wikipedia 30,370,000 km² incl. islands (search snippets only; Britannica page 403) | N, R (snippet) | checked to "about 30 million"; no UN/FAO continental figure found (UN data pages contradict each other). Narrate "about 30 million km²" |
| 3 | Greenland area 2,166,086 km²; ~81% ice; ice-free 410,449 km² | Statistics Greenland (stat.gl) and CIA Factbook archive, **search snippets only**: stat.gl PDF 404 / 403, CIA Factbook retired 4 Feb 2026, `curl` download blocked in this session | P (snippet) | NOT read. Narrate "about 2.2 million km²" only after reading one primary page; ice figures disagree (CIA ~1.71 M vs Norden 1.756 M km² ice) → do not use ice numbers |
| 4 | Ratio check | 30.3 M / 2.166 M ≈ 14.0 | C | consistent with #1 |
| 5 | Mercator: Gerardus Mercator, Flemish, 1569, for marine navigation | Al Jazeera: "designed for maritime navigation by Flemish cartographer Gerardus Mercator in 1569."; Wikipedia: "first presented by Flemish geographer and mapmaker Gerardus Mercator in 1569." | N, S | checked |
| 6 | Why it suits navigation: lines of constant bearing (rhumb lines) are straight; it is conformal (keeps angles) | Wikipedia: "uniquely suited to marine navigation" because it maps "constant bearing" trajectories "to straight lines on the map"; "conformal cylindrical map projection"; [MathWorld](https://mathworld.wolfram.com/MercatorProjection.html): "widely used for navigation since loxodromes are straight lines (although great circles are curved)." | S, R | checked |
| 7 | Size inflates with distance from the Equator; infinite at the poles | UN News: landmasses "appear increasingly enlarged the farther they are from the Equator."; Wikipedia: "the linear scale becomes infinitely large at the poles." | N, S | checked |
| 8 | Linear scale factor sec φ, area factor sec²φ (60°N: 4×; 70°N: ~8.6×; 80°N: ~33×) | Formula not read verbatim (Snyder USGS PP 1395 403; MathWorld equations are images). Measured in d3-geo, matches within 1% (see "Our calculations") | C (measured) | checked by measurement; say "on this map" |
| 9 | A sphere cannot be flattened without distortion (Gauss, Theorema Egregium); orange peel tears | [Wikipedia, Map projection](https://en.wikipedia.org/wiki/Map_projection) (search snippet): "one cannot flatten an orange peel without tearing and warping it"; [Wikipedia, Theorema Egregium](https://en.wikipedia.org/wiki/Theorema_Egregium) (snippet): sphere curvature 1/R², plane 0, not isometric | S (snippet) | read both pages before script; good teaching beat ("every flat map lies somewhere; you choose where") |
| 10 | No map keeps both area and angles | arXiv snippet ("every planar parameterization must distort areas, angles, or both") | S (snippet) | needs a read source; optional |
| 11 | Greenland spans about 59.8°N (Cape Farewell 59°46′23″N) to 83.65°N (Cape Morris Jesup 83°39′N, northernmost point of mainland Greenland; Kaffeklubben Island slightly further north) | [Wikipedia, Cape Farewell](https://en.wikipedia.org/wiki/Cape_Farewell,_Greenland) (read), [Wikipedia, Cape Morris Jesup](https://en.wikipedia.org/wiki/Cape_Morris_Jesup) (read by checker) | S | checked; corrected from 59.7 |

## Added for the script (2026-12-03)
| # | Claim | Source | Level | Status |
|---|---|---|---|---|
| 17 | Orange peel: "one cannot flatten an orange peel without tearing and warping it"; "an area-preserving projection can not be [conformal]" | [Wikipedia, Map projection](https://en.wikipedia.org/wiki/Map_projection) (read verbatim) | S | checked |
| 18 | Theorema Egregium = Latin "remarkable theorem", proved by Carl Friedrich Gauss in 1827; "no planar (flat) map of Earth can be perfect, even for a portion of the Earth's surface." | [Wikipedia, Theorema Egregium](https://en.wikipedia.org/wiki/Theorema_Egregium) (read verbatim) | S | checked |
| 19 | DR Congo 2,345,409 km² | [Wikipedia, DR Congo](https://en.wikipedia.org/wiki/Democratic_Republic_of_the_Congo) (infobox via summary) | S | DR Congo ~8% larger than Greenland (2,166,086); our data 1.09× |
| 20 | Brazil 8,510,346 km² (infobox; another section 8,515,767) | [Wikipedia, Brazil](https://en.wikipedia.org/wiki/Brazil) (via summary) | S | Brazil ~3.9× Greenland; our data 3.98× |
| 21 | Quiz pairs on standard Mercator (C, `hesap.mjs`): Greenland drawn 14.9× DR Congo; Greenland drawn 3.9× Brazil; Russia drawn 9.2× Brazil (true 2.0×) | `harita/hesap.mjs` | C | checked by script |

## Added for the extension (2026-12-03)
| # | Claim | Source | Level | Status |
|---|---|---|---|---|
| 22 | Web Mercator "became the de facto standard for web mapping applications after Google Maps adopted it in 2005"; "used by virtually all major online map providers, including Google Maps" (also Bing, OpenStreetMap, Esri...); "north is up everywhere"; "angles are locally correct"; Google Maps cut off at 85.051129° N/S; US NGA "declared this map projection to be unacceptable for any official use" | [Wikipedia, Web Mercator](https://en.wikipedia.org/wiki/Web_Mercator_projection) (read in full) | S | checked |
| 23 | Google, 2 Aug 2018 tweet: "With 3D Globe Mode on Google Maps desktop, Greenland's projection is no longer the size of Africa." Zooming out on desktop moves from a flat map to "an interactive globe"; desktop only at the time | [TechCrunch, 3 Aug 2018](https://techcrunch.com/2018/08/03/google-maps-is-no-longer-flatearth/) (read) | N (quotes Google) | checked; current mobile behaviour not checked → say "in 2018, on desktop" |
| 24 | Gall–Peters: "first described in 1855 by the Scottish clergyman James Gall"; Arno Peters "independently devised a similar projection" in 1967, "presented [it] in 1973 as the 'Peters world map'"; "a rectangular, equal-area map projection"; the "area-correct" novelty claim was "inaccurate" (older equal-area projections exist); critics noted "particularly large distortions"; "promoted by UNESCO"; Boston Public Schools began phasing it in "in March 2017" | [Wikipedia, Gall–Peters projection](https://en.wikipedia.org/wiki/Gall%E2%80%93Peters_projection) (read in full) | S | checked |
| 25 | "In 1989 and 1990, after some internal debate, seven North American geographic organizations adopted a resolution rejecting all rectangular world maps" (NACIS declined to endorse) | same | S | checked |
| 26 | Russia vs Brazil: true 1.99×, on standard Mercator 9.2× | `harita/hesap.mjs` | C | checked |

## Our calculations (C level; `harita/hesap.mjs`, run 2026-12-03)
Data: Natural Earth via `world-atlas@2` countries-10m (public domain); `d3-geo@3`; sphere R = 6371.0088 km. Africa = 56 African country polygons by name (excludes e.g. Canary Is., Réunion, Socotra, which belong to non-African states in the data).

| Result | Value | Use |
|---|---|---|
| Sphere area Greenland | 2.138 M km² (official 2.166 M; −1.3%, sphere + data resolution) | cross-check only; narrate the official figure once read |
| Sphere area Africa | 29.99 M km² (sources ~30.3 M incl. all islands) | cross-check only |
| Africa / Greenland, true | **14.03** | confirms "14 times" |
| Africa / Greenland, **on a Mercator map** | **0.95**: Greenland is drawn ~5% *bigger* than Africa | strong hook: "On this map Greenland is even slightly bigger than Africa." (true for standard Mercator clipped at ~85°) |
| Africa / Greenland on Equal Earth | 14.03 | shows Equal Earth keeps area |
| Mercator area factor, measured vs sec²φ | 0°: 1.00, 20°: 1.13, 40°: 1.71, 60°: 4.01, 66°: 6.07, 70°: 8.59, 75°: 15.0, 80°: 33.5, 83°: 68.3; matches sec²φ within 1% (script asserts it) | claim #8 now shown by measurement |
| Mean Mercator inflation | Greenland 16.4×, Africa 1.12× | "Greenland is blown up about 16 times, Africa barely at all" |

Limit: the on-map ratio depends on the exact Mercator variant and clipping; Web Mercator (Google Maps style) uses the same formula on a sphere, so the ratio is the same (unsourced: check before narrating). Say "on a standard Mercator map".

## News hook (timely, 2025-2026)

| # | Claim | Source | Level | Status |
|---|---|---|---|---|
| 12 | 4 Sep 2026: UN General Assembly resolution (A/80/L.104) passed 164-1, 6 abstentions (Estonia, Georgia, Lithuania, Moldova, Serbia, Ukraine); US against; nonbinding; "does not ban the Mercator projection or impose a replacement"; encourages "the Equal Earth projection and other so-called equal-area maps when relative size matters" | [UN News](https://news.un.org/en/story/2026/09/1168284); [UN press release GA/12779](https://press.un.org/en/2026/ga12779.doc.htm) (read): title "Correct the map: rebalancing global cartographic representation and promoting equitable representation of the world's regions, particularly Africa"; "calls for wider use of equal-area map projections, particularly the Equal Earth projection, in contexts where the comparative size of continents matters" (press office summary, not operative text) | P (UN) | checked. Say "encourages", never "the UN adopted Equal Earth" |
| 12b | Positions in the debate (only if used, neutral): US said the draft "cannot be separated from the much larger and more radical ideological project it belongs to" (US speaker unnamed in the release; quote is about the draft, not about Equal Earth itself). Ukraine "does not oppose the core principles" but objected that Equal Earth maps as used depict its occupied territory "in a manner that is wholly unacceptable". | GA/12779 (read) | P (UN) | checked. Note: Fox News headline "US brands it 'radical ideological project'" paraphrases loosely |
| 13 | AU support: Aug 2025 (Deputy Chairperson Selma Malika Haddadi, Reuters interview); AU Assembly (39th Ordinary Session, Feb 2026) endorsed the "Correct the Map of Africa Initiative", championed by Togo, which took it to the UN General Assembly | [AU press release 0118/2026, 12 Jun 2026](https://au.int/sites/default/files/pressreleases/46520-pr-Correct_the_map_PR_Final.pdf) | P | checked |
| 14 | Campaign #CorrectTheMap led by Africa No Filter and Speak Up Africa; promotes Equal Earth | [correctthemap.org](https://correctthemap.org); AU release | advocacy, P | checked |
| 15 | Equal Earth: equal-area, by Bojan Šavrič, Bernhard Jenny, Tom Patterson, 2018 | [Wikipedia](https://en.wikipedia.org/wiki/Equal_Earth_projection), Al Jazeera | S, N | checked (one search said NPR wrote 2017: ignore, use 2018) |
| 16 | World Bank: uses Winkel-Tripel or Equal Earth for static maps, phasing out Mercator on web maps | [bdnews24 (Reuters), 15 Aug 2025](https://bdnews24.com/world/3fe0a319e47c) | N | checked (spokesperson quote) |

## Balance / other view (rule 1)
- Mercator is not "wrong": it does its job (straight compass courses, true local shapes). Web maps use Web Mercator for zooming (claim not yet sourced; find a read source or drop).
- US position at the UN: Fox News quotes the US envoy calling Equal Earth a "radical ideological project" (search snippet only). If used, read the article and quote exactly; keep neutral, no political judgement.
- Equal Earth also distorts (shapes near the edges); every flat map trades something (#9). Say so.

## Failed / unread (honest list)
- NPR 2026-01-07 and 2025-08-21 articles: timeouts. Britannica, Snyder USGS PDF, stat.gl, Norden, equal-earth.com: 403/404. `curl` download denied by the permission classifier.
- Greenland area (#3) and formula (#8) still need one read source each, or our own d3-geo calculation for #8.

## Visual plan with `map-animation` (Path B, vector, code-rendered)
- Data: Natural Earth 1:50m land/countries GeoJSON (public domain); projections from `d3-geo` (`geoOrthographic`, `geoMercator`, `geoEqualEarth` all built in).
- Beat 1 (0-5 s): Mercator world, Greenland and Africa lit, rest dimmed (focus + context); Greenland label pops.
- Beat 2: 3D globe (orthographic) with the orange-peel idea: globe unrolls to a cylinder then flat (interpolate raw projections `orthographic → mercator`), Greenland swells as it slides north on screen.
- Beat 3: drag Greenland down to the Equator on the Mercator map: it shrinks live (re-project the same polygon at each latitude) → payoff ~45 s: "14 times".
- Beat 4: latitude bands with sec²φ multipliers (4× at 60°, ~33× at 80°), measured from the projection, not typed.
- Beat 5: morph Mercator → Equal Earth; the 2026 UN vote as a date card + highlighted resolution text (only quotes we read).
- Signature: graphic overlays at 12 fps steps on a 30 fps base, per the skill; camera always drifting (`hareketli-sahne`).
- Engine: channel 3 renders HTML scenes headless (`002-new-money/sahne/`); reuse that over adding Remotion (no new dependency).

## Checks (rule 1)
- Own check: every claim above against its quoted source (2026-12-03).
- Independent checker (subagent without our results, 2026-12-03): 11 VERIFIED, 2 PARTLY, 0 WRONG. Findings re-checked by us from the source where they changed the file:
  - #11 south tip is 59.77°N, not 59.7 → fixed (Cape Farewell page read).
  - UN press release GA/12779 found and read → title and wording added (#12, #12b).
  - #3 Greenland area: checker read [Wikipedia, Greenland](https://en.wikipedia.org/wiki/Greenland): "The total area is 2,166,086 km2 ... (including other offshore minor islands)"; stat.gl PDFs still 404; newest Statistics Greenland edition reportedly rounds to "2.2 mio. km²" (not read). Narrate "about 2.2 million km²" (safe in every source); show 2,166,086 only with "Wikipedia / Statistics Greenland" caveat or not at all.
  - #7 "no map keeps both area and angles": a consequence of the theorem (such a map would be an isometry); word it as a consequence.
  - #5: Mercator became the navigation standard later (18th century, per Wikipedia): do not say sailors used it from 1569.
- Viewer objections to address in the script: 14× depends on counting islands (still ~13-14× without them); Mercator is a tool, not an error (keeps angles); "same size" depends on where the map is cut at the top; UN resolution only encourages; Equal Earth distorts shapes; present the vote neutrally.

## Next
1. Optional: user saves the Statistics Greenland PDF locally for a primary area figure.
2. After research approval: `hikaye-senaryo` → flow, title re-score (`video-basligi`), hook per `izleyici-tutma`.
