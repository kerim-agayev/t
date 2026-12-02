---
name: blender-kutuphanesi
description: Blender ile 3D sahne, model, materyal, ışık, kamera, animasyon veya stil işi yapılırken kullan; 94 uzman Blender skill'inin bulunduğu yerel kütüphaneye yönlendirir.
---

Kütüphane: `~/.claude/blender-skills/` (kaynak: https://github.com/arjun988/blender-skills, MIT, commit `904f095`).

1. İşe uyan skill'in `<ad>/SKILL.md` dosyasını Read ile oku (adlar için klasörü listele; yönlendirme tablosu `blender-director/SKILL.md` içinde). Yalnız gerekenleri oku.
2. Ortak belgeler: `references/`.
3. Skill'ler Blender MCP ve oyun varlığı hattı varsayar. Bu depoda MCP kurulu değil: `blender/domino.py` gibi `blender -b -P` Python betiği yaz. CLAUDE.md kuralları önceliklidir.

Klasör yoksa (başka bilgisayar): depoyu geçici klasöre klonla, içindeki `.claude/skills/` içeriğini `~/.claude/blender-skills/` altına kopyala.

**Kurs kütüphanesi:** `C:\Users\user\Desktop\my_documents\blender_files\KATALOG.md` (hazır oda, eşya, karakter, ağaç, fizik, malzeme, HDRI, eklenti listesi ve ekleme tarifi). Sıfırdan model yapmadan önce oraya bak; dosyalar yalnız bu bilgisayarda, repoya girmez.
