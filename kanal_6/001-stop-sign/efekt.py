"""Ses efekti anları (araclar/sfx.py). Anlar sahne/planlar*.js içindeki olay() zamanlarıyla aynı sözcüklerden gelir."""

EFEKT = [
    # cümle, an, tür, süre, kayma
    ("Hook_0", "eight", "kalem", 0.9, 0.0),          # sekiz kenar çizilir
    ("Hook_0", "one word", "kalem", 0.45, -0.1),
    ("Hook_1", "yellow", "rulo", 0.75, -0.45),       # levha sarıya boyanır
    ("Hook_4", "son+0", "tik", 0.06, 0.0),           # 3-2-1
    ("Hook_4", "son+1", "tik", 0.06, 0.0),
    ("Hook_4", "son+2", "tik", 0.06, 0.0),
    ("Chaos_0", "kesme", "kagit", 0.55, -0.22),      # perde geçişleri
    ("Shape_0", "kesme", "kagit", 0.55, -0.22),
    ("Shape_0", "eight sides", "kalem", 1.3, -0.2),
    ("Code_0", "kesme", "kagit", 0.55, -0.22),
    ("Code_2", "color code", "kalem", 1.0, -0.2),
    ("Code_2", "red meant", "kalem", 0.55, -0.1),
    ("Code_4", "answer A", "kalem", 0.5, -0.05),
    ("Yellow_0", "kesme", "kagit", 0.55, -0.22),
    ("Yellow_0", "different", "kalem", 0.65, -0.15),
    ("Night_0", "kesme", "kagit", 0.55, -0.22),
    ("Night_6", "black on yellow", "kalem", 1.2, -0.15),
    ("Turn_0", "kesme", "kagit", 0.55, -0.22),
    ("Turn_0", "red", "rulo", 1.05, -0.45),          # zirve: levha kırmızıya boyanır
    ("Turn_2", "answer B", "kalem", 0.65, 0.15),
    ("Why_0", "kesme", "kagit", 0.55, -0.22),
    ("Why_4", "dropped", "kalem", 0.7, -0.1),
    ("Why_4", "banned", "kalem", 0.45, -0.1),
    ("Why_6", "change", "rulo", 1.1, -0.15),
    ("Why_6", "1971", "kalem", 0.65, -0.1),
    ("World_0", "kesme", "kagit", 0.55, -0.22),
    ("Close_0", "kesme", "kagit", 0.55, -0.22),
    ("Close_0", "red", "kalem", 0.8, -0.15),
]
