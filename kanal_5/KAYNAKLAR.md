# Kurulan üçüncü taraf parçalar (2026-11-28)

Liste: `skills.txt`. İnceleme: dosya taraması (gizli talimat, uzaktan komut, anahtar okuma, görünmez karakter, kurulum kancası) ve ana talimat dosyalarının okunması. Satır satır tam kod denetimi **yapılmadı**.

| Depo | Sürüm (commit) | Lisans | Nasıl kuruldu | Not |
|---|---|---|---|---|
| CloudAI-X/threejs-skills | 0e18186 | MIT | `.claude/skills/threejs-*` (13) | yalnız belge |
| iart-ai/webgl-animation-skills | 0041933 | MIT | `webgl-threejs-animation`, `particle-system`, `shader-glsl`; betikler `.vendor/webgl-scripts/` | `threejs-animation` ad çakışması yüzünden yeniden adlandırıldı |
| cumalibilgic/cinematic-3d-video | d38ea1b | MIT | `.claude/skills/cinematic-3d-video` | Three.js + başsız Chrome + ffmpeg; deneme videosunda kullanıldı |
| Asbeel24/cinematic3d | 8cb72b7 | **lisans yok** | `.claude/skills/cinematic-3d` | Remotion tabanlı (Remotion'un kendi lisans şartı var); `npm install` ister; belgesi Çince |
| erickirmer17-lgtm/motion-director | 1d95832 | **lisans yok** | `.claude/skills/motion-director` | ücretli servis adımları var (her ücretten önce sor) |
| heygen-com/hyperframes | 95fbc4f | Apache-2.0 | 9 skill | **varsayılan olarak kullanım bildirimi gönderir; kapalı tut** (CLAUDE.md) |
| ahujasid/mcp-for-blender | 7f31a46 / PyPI 2.3.3 | MIT | `.mcp.json` "blender", telemetri kapalı; eklenti `.vendor/blender_mcp_addon.py` | sunucu açılışı denendi; eklenti kurulmadı (bu PC'de Blender kurulu değil). Bkz. `BLENDER_MCP_KURULUM.md` |
| DmitriyGolub/threejs-devtools-mcp | 8151443 / npm 0.5.0 | MIT | `.mcp.json` "threejs-devtools" | denenmedi |
| modelcontextprotocol/ext-apps (threejs-server) | 87bcdc8 / npm 2.0.4 | MIT (örnek) | `.mcp.json` "threejs-app" | 3D görünümü yalnız "MCP Apps" destekleyen uygulamada çıkar; denenmedi |

Üçüncü taraf dosyalar GitHub'a gönderilmez (`.gitignore`). Başka bilgisayarda yukarıdaki commit'lerden yeniden indirilir.
