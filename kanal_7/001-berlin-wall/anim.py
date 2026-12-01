# python anim.py : video/kare.html (shot definitions) + anim.js -> index.html (?n= stills, or window.seek(t) video)
from pathlib import Path

H = Path(__file__).parent
s = (H / "video/kare.html").read_text(encoding="utf-8")


def rep(a, b):
    global s
    assert a in s, a
    s = s.replace(a, b, 1)


rep('<meta charset="utf-8">\n', '<meta charset="utf-8">\n<base href="video/">\n')
rep("body>*,#s>*{position:absolute}\n#s{position:absolute;left:0;top:0;width:1920px;height:1080px;overflow:hidden}",
    "html{background:#000}\n.shot,.cam{position:absolute;left:0;top:0;width:1920px;height:1080px}\n"
    ".shot{overflow:hidden;background:#14181a}\n.shot>*,.cam>*{position:absolute}")
rep('<div id="s"></div>\n', '')
rep('<script src="geo.js"></script>', '<script src="geo.js"></script>\n<script src="../vendor/shot.js"></script>')
rep("../../../vroid/node_modules/three/build/three.module.min.js", "../vendor/three.module.min.js")
rep('const S = document.getElementById("s");', 'let S, N;')
rep('const bg = c => S.className = c;', 'const bg = c => S.classList.add(c);')
rep('<filter id="w" ', '<filter id="w${N}" ')
rep('<g filter="url(#w)">', '<g class="ink" filter="url(#w${N})">')
# copy each map to a plain image and free the WebGL context (browsers allow only a few)
rep("  S.appendChild(el);\n",
    "  const pic = new Image(); pic.src = el.toDataURL(); pic.style.cssText = el.style.cssText; pic.width = W; pic.dataset.map = 1;\n"
    "  ren.dispose(); ren.forceContextLoss(); S.appendChild(pic);\n")
i = s.index("const n = +new URLSearchParams")
j = s.index("</script>", i)
s = s[:i] + (H / "anim.js").read_text(encoding="utf-8") + s[j:]
(H / "index.html").write_text(s, encoding="utf-8")
print("index.html ok")
