# MCP for Blender: diğer bilgisayarda kurulum

Hazırlandı: 2026-11-28. Diğer bilgisayarda Claude Code'a şunu yaz: **"kanal_5/BLENDER_MCP_KURULUM.md dosyasını uygula"**.

## Bu bilgisayarda yapılan
- `.mcp.json` içine "blender" sunucusu eklendi (PyPI `mcp-for-blender==2.3.3`, `DISABLE_TELEMETRY=true`).
- Sunucu indirildi ve el sıkışma denendi: açıldı, 10 araç listeledi.
- **Blender bu PC'de kurulu değil** (yalnız boş klasör), eklenti kurulmadı; Blender bağlantısı denenmedi.

## Gerekenler
- Blender 3.0 veya üstü (daha yeni sürüm önerilir; Gaussian splat özelliği 5.3+ ister).
- [uv](https://docs.astral.sh/uv/) (`uvx` PATH'te).

## Adımlar
1. Eklentiyi indir (incelenen sürüm; MIT lisansı), Git Bash:
   ```bash
   cd kanal_5 && mkdir -p .vendor
   curl -L -o .vendor/blender_mcp_addon.py https://raw.githubusercontent.com/ahujasid/mcp-for-blender/7f31a4623cafac7441ba9b97e67a8787b9069ee2/addon.py
   ```
2. Blender: **Edit → Preferences → Add-ons → Install** → `kanal_5/.vendor/blender_mcp_addon.py` → "MCP for Blender" kutusunu işaretle. (Blender 4.2+ sürümlerde Install, sağ üstteki ok menüsünde: "Install from Disk".)
3. Eklenti ayarlarında **Allow Telemetry kapalı** kalsın (varsayılan kapalı).
4. 3D görünümde `N` → **MCP for Blender** sekmesi. Sunucu kendiliğinden açılır; açılmadıysa **Start MCP Server** (port 9876).
5. Claude Code'u `kanal_5` klasöründe aç, `.mcp.json` sunucusunu onayla.
6. Deneme: "get_addon_status ve get_scene_info çalıştır".

## Dikkat
- `execute_blender_code` Blender içinde Python kodu çalıştırır: açık dosyayı önce kaydet.
- Deponun `install.ps1` / `install.sh` betiklerini (`irm ... | iex`) kullanma; yukarıdaki adımlar yeterli.
- `generate_3d` gibi bazı araçlar dış servise bağlanır, ücret veya anahtar isteyebilir: önce sor.
