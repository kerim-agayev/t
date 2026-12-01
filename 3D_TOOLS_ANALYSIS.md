# AI 3D model tools: access from Blender and pricing

Checked **2026-12-01**. Nothing was generated or tested: no quality claim below is measured. Prices change, so re-check the official page before paying. This repo is public: never put API keys in files or commits.

## Verdict
- **AI tool:** organic or decorative objects (statue, animal, figure, ornate prop, furniture).
- **Code (Claude Code):** moving mechanisms (gears, crane, lock) where sizes and ratios must be computed; also light, camera, animation, render.
- **Code or open-licence assets:** maquettes, buildings, simple props.
- Expected limits of generated models (general knowledge, check in the test): often one fused mesh, inaccurate dimensions, invented hidden sides. A historical object needs the on-screen `reconstruction` label.
- Blender is optional: a GLB file can go straight into a Three.js scene.

## Access from Blender: MCP for Blender
Community add-on ([repo](https://github.com/ahujasid/mcp-for-blender), [integrations](https://www.mcp-for-blender.com/docs/concepts/integrations-overview)). Setup in this repo: `kanal_5/BLENDER_MCP_KURULUM.md` (pins version 2.3.3; the pages above describe the current version, and the pinned one was not compared).

| Service | In the add-on |
|---|---|
| Hyper3D Rodin | own key (hyper3d.ai or fal.ai), or shared **free trial key** with a daily limit, number not stated ([docs](https://www.mcp-for-blender.com/docs/integrations/hyper3d-rodin)) |
| Hunyuan3D | own Tencent key, paid API |
| Meshy | own key (paid Meshy plan) or add-on subscription |
| Tripo | add-on subscription only (Pro and up) |
| Poly Haven | free, no key, open licences |
| Poly Pizza | free key |
| Sketchfab | own key |
| World Labs Marble | own key or add-on Pro and up (splat worlds need Blender 5.3+) |

### Add-on subscription ([premium](https://www.mcp-for-blender.com/premium)), monthly, unused generations expire
| Plan | Price | Standard | High quality (includes Rodin) |
|---|---|---|---|
| Hobby | $10 | 25 | none |
| Pro | $20 | 25 | 8 |
| Studio | $60 | 60 | 30 |
| Max | $100 | 100 | 50 |

Licence terms of models generated through this subscription: **not checked**.

## Direct pricing

### Meshy ([pricing](https://www.meshy.ai/pricing), [API credits](https://docs.meshy.ai/en/api/pricing)), official pages
| Plan | List price per month | Credits per month |
|---|---|---|
| Free | $0 | 100 |
| Pro | $20 | 1,000 |
| Premium | $40 | 3,000 |
| Ultra | $100 | 8,000 |
| Studio (team) | $70 | 5,500 |

- Black Friday, **Nov 23 to Dec 2, 2026**, billed yearly: Pro $12/mo ($144 upfront), Premium $20/mo, Ultra $80/mo. The page is unclear about the regular month-to-month price: confirm at checkout.
- Image to 3D (API, meshy-7.1): mesh only 20 credits, 2K or 4K textures 30, 8K 35. meshy-6-lite: 5 / 15. Web app cost per task was not stated.
- About $0.60 per textured model on Pro (30 API credits at $20 per 1,000).
- Free: 10 Meshy 6 Lite downloads per month, CC BY 4.0 (commercial use with attribution). Paid: you own the assets, unlimited downloads.
- API from Pro up. Blender plugin exists; "from Pro up" is inferred from the comparison table.

### Hyper3D Rodin ([plans](https://hyper3d.ai/subscribe)), official page
| Plan | Monthly | Yearly (per month) | Vendor estimate | API |
|---|---|---|---|---|
| Free | $0 | $0 | previews for some models | no |
| Creator | $30 | $24 | about 60 models | not listed |
| Business | $120 | $96 | about 416 models | yes |

- Creator: "Unlimited export and any use", about $0.50 per model. Extra credits $1.5 each.
- Credits per plan and per model were not stated.
- **Creator shows no API access**, so using your own Rodin key inside Blender appears to need Business or a fal.ai key (fal.ai price not checked).
- The page showed a "Prices can't be shown right now" banner while the cards still had prices.

### Tripo, third-party sources only (official page returned 403)
Pro about $20/mo for about 3,000 credits; free plan non-commercial; Blender bridge on paid plans. Sources disagree: [Voyager](https://voyager.so/blog/tripo-ai-review), [DEV](https://dev.to/rohanmori/tripo-ai-review-2026-i-tested-the-free-3d-model-generator-end-to-end-2ok7).

### Hunyuan3D hosted, third-party sources only (official site not readable)
About 20 free generations per day reported; paid API ([source](https://www.chineseaitools.com/en/products/hunyuan-3d-global)). Output rights: unknown.

## Local models: not recommended
| Model | Need | Licence |
|---|---|---|
| [Hunyuan3D 2.1](https://github.com/Tencent-Hunyuan/Hunyuan3D-2.1) | 10 GB VRAM shape, 21 GB texture | [community licence](https://raw.githubusercontent.com/Tencent-Hunyuan/Hunyuan3D-2.1/main/LICENSE) excludes EU, UK, South Korea: risky for worldwide videos |
| [TRELLIS.2](https://github.com/microsoft/TRELLIS.2) | 24 GB VRAM, tested on Linux only | MIT (some NVIDIA dependencies have their own licences) |

Neither fits an RTX 3060 for full textured output.

## PCs
- Home PC (Intel HD 4000, AMD HD 7670M): below [Blender's requirements](https://www.blender.org/download/requirements/). Web tools only.
- Work PC (RTX 3060, Blender 5.1 per root `CLAUDE.md`): do the Blender work here.

## Test plan
1. Free first: same reference image through the Rodin trial key (in Blender) and Meshy Free (browser).
2. Compare in one scene: triangles, separate parts, textures, back side, time.
3. If paying, buy **one month** of one tool. For use inside Blender, Meshy Pro is the cheapest direct plan found that lists API access. Do not buy a yearly plan before testing.
4. Before publishing: check that plan's licence and attribution, and add it to the video's `PAKET.md`.

## Prompt for Claude Code on the work PC (open it in `kanal_5/`)
```text
Reply to me in short Turkish. Write files and code in English.

Read ../3D_TOOLS_ANALYSIS.md. Goal: test AI 3D model generation inside Blender.
Start with free options. If I decide to pay, first tell me the current official
price and wait for my approval. I buy plans and enter API keys myself; never
write keys into files, commits or chat.

1. Apply BLENDER_MCP_KURULUM.md (Blender 5.1). Keep telemetry off. Tell me which
   clicks I must do inside Blender.
2. Check get_addon_status. Enable Hyper3D Rodin in the add-on panel and use the
   free trial key button. If this add-on version has no free trial or it fails,
   stop and tell me.
3. Ask me which object to test. Give me an English image prompt and a file name;
   I will generate the reference image myself.
4. Save the .blend file before running code in Blender. Generate one model from
   my image and import it.
5. Render 3 stills (front, side, back). Report triangle count, whether parts are
   separate objects, texture quality, visible defects and generation time.
6. Export a GLB and check that it loads in a Three.js scene.
7. Do not commit or push unless I ask.
```
