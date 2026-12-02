# Render the Robb-Silberman pages used on screen (1000 px wide) and locate highlight boxes in page units. PDF page minus 17 = printed page.
import fitz, json, os
H = os.path.dirname(os.path.abspath(__file__)); d = fitz.open(os.path.join(H, "..", "scratch", "robb.pdf"))
Q = {3: ["dead wrong", "inability to collect", "serious errors", "assumptions"], 28: ["in no instance", "skew or alter", "That said", "did not encourage", "full understanding", "frailties"], 65: ["fabricator"], 69: ["decidedly wrong"],
     75: ["recalled"], 93: ["forged documents"], 95: ["forgeries"], 103: ["not communicated"], 104: ["hydrogen"], 108: ["terrible hangover", "eve of"]}
out = {}
for p, ss in Q.items():
    pg = d[p - 1]; k = 1000 / pg.rect.width
    pg.get_pixmap(matrix=fitz.Matrix(k, k)).save(os.path.join(H, "..", "kaynak", "png", f"p{p}.png"))
    out[p] = {"h": round(pg.rect.height * k)}
    for s in ss: out[p][s] = [[round(r.x0 * k), round(r.y0 * k), round((r.x1 - r.x0) * k), round((r.y1 - r.y0) * k)] for r in pg.search_for(s)]
json.dump(out, open(os.path.join(H, "marks.json"), "w"), indent=1); print(json.dumps(out)[:600])
