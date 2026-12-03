# Render the 1912 report pages used on screen (1000 px wide) and locate highlight boxes in page units.
# Source: archive.org losssteamshipti00titgoog (US Govt. Printing Office 1912 reprint of the British report; Harvard copy, Google scan).
import fitz, json, os
H = os.path.dirname(os.path.abspath(__file__)); d = fitz.open(os.path.join(H, "..", "scratch", "br1912.pdf"))
Q = {44: ["Time in which the damage", "about 300 feet", "less than 10 seconds"], 46: ["did not break in two", "FINAL EFFECT"],
     47: ["in succession", "possibly have coped", "been flooded", "Observations"], 50: ["Bulkhead Committee", "in good time"]}
out = {}
for p, ss in Q.items():
    pg = d[p - 1]; k = 1000 / pg.rect.width
    pg.get_pixmap(matrix=fitz.Matrix(k * 1.5, k * 1.5)).save(os.path.join(H, "..", "kaynak", "png", f"p{p}.png"))
    out[p] = {"h": round(pg.rect.height * k)}
    for s in ss:                                   # one box per line (search_for splits words on scans)
        L = []
        for r in pg.search_for(s):
            if L and abs(L[-1].y0 - r.y0) < 6 and r.x0 >= L[-1].x0: L[-1] |= r
            else: L.append(fitz.Rect(r))
        out[p][s] = [[round(r.x0 * k), round(r.y0 * k), round((r.x1 - r.x0) * k), round((r.y1 - r.y0) * k)] for r in L]
json.dump(out, open(os.path.join(H, "marks.json"), "w"), indent=1); print(json.dumps(out))
