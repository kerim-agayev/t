"""Video 5 drawing kit ("night wire"): aurora curtains, telegraph parts, sparks, paper slips, tape.
Used by kareler.py (sample frames) and later by sahneler.py."""
import numpy as np
from manim import *

from tahta import P, sketch, text

INK_DARK, SLIP, WOOD, COPPER, BRASS = "#2b2a28", "#fbf4dd", "#8a5a33", "#c77b3a", "#d9a441"


def aurora(seed=1, bands=((1.3, 1.0, "red"), (0.2, .8, "green")), strength=1.0, floor=-3.2):
    """RGBA curtain layer covering the board. bands: (base height in units, strength, 'red' | 'green' | 'violet')."""
    h, w = 450, 800
    rng = np.random.default_rng(seed)
    x = np.linspace(-8, 8, w)[None, :]
    y = np.linspace(4, -5, h)[:, None]
    colors = {"red": ((255, 70, 95), (150, 30, 90)), "green": ((120, 255, 170), (40, 150, 170)),
              "violet": ((190, 130, 255), (80, 60, 180))}
    rgb, alpha = np.zeros((h, w, 3)), np.zeros((h, w))
    for base, power, name in bands:
        ph = rng.uniform(0, 6.3, 6)
        curve = base + .45 * np.sin(.55 * x + ph[0]) + .22 * np.sin(1.4 * x + ph[1])
        shear = .12 * y + .25 * np.sin(.7 * y + ph[2])
        rays = (.5 + .5 * np.sin(5.3 * (x + shear) + ph[3])) * (.55 + .45 * np.sin(12.7 * (x + shear) + ph[4]))
        rays = .35 + .65 * rays ** 1.5
        patch = .55 + .45 * np.sin(.9 * x + ph[5])
        d = y - curve
        glow = np.where(d >= 0, np.exp(-d / 1.5), np.exp(d / .16))
        a = np.clip(glow * rays * patch * power * strength, 0, 1) * np.clip((y - floor) / .8, 0, 1)
        t = np.clip(d / 2.2, 0, 1)[..., None]
        c = np.array(colors[name][0]) * (1 - t) + np.array(colors[name][1]) * t
        rgb = rgb * (1 - a[..., None]) + c * a[..., None]
        alpha = alpha + a * (1 - alpha)
    rgb = rgb / np.maximum(alpha[..., None], 1e-3)
    m = ImageMobject(np.dstack([np.clip(rgb, 0, 255), alpha * 215]).astype(np.uint8))
    m.stretch_to_fit_width(16).stretch_to_fit_height(9)
    return m.move_to(P(0, -.5)).set_z_index(-50)


def poly(points, color, fill=None, op=1.0, w=4, seed=0):
    m = sketch(Polygon(*[P(*q) for q in points], color=color, stroke_width=w), seed=seed)
    return m.set_fill(fill, op) if fill else m


def seg(a, b, color, w=5):
    return sketch(Line(P(*a), P(*b), color=color, stroke_width=w))


def path(points, color, w=5):
    return sketch(VMobject(color=color, stroke_width=w).set_points_as_corners([P(*q) for q in points]))


def curve(points, color, w=5):
    return VMobject(color=color, stroke_width=w).set_points_smoothly([P(*q) for q in points])


def circle(r, pos, color, w=5, fill=None, op=1.0):
    m = sketch(Circle(r, color=color, stroke_width=w), min(.018, r * .04)).move_to(P(*pos))
    return m.set_fill(fill, op) if fill else m


def glow(pos, r, color, op=.5, n=7):
    return VGroup(*[Circle(r * (k + 1) / n, stroke_width=0).set_fill(color, op / n * 1.4).move_to(P(*pos)) for k in range(n)])


def spark(pos, r=.7, n=11, seed=3, color="#ffe27a"):
    rng = np.random.default_rng(seed)
    g = VGroup(glow(pos, r * 1.1, color, .75))
    for k in range(n):
        a = TAU * k / n + rng.uniform(-.2, .2)
        rr = r * rng.uniform(.55, 1.15)
        pts = [(pos[0] + rr * s * np.cos(a + j), pos[1] + rr * s * np.sin(a + j))
               for s, j in ((.12, 0), (.45, .22), (.62, -.14), (1, .03))]
        g.add(VMobject(color=color, stroke_width=4).set_points_as_corners([P(*q) for q in pts]))
    g.add(Dot(P(*pos), radius=r * .13, color="#ffffff"))
    return g


def bolt(a, b, seed=5, n=9, amp=.22, color="#ffe27a", w=6):
    rng = np.random.default_rng(seed)
    a, b = np.array(a, float), np.array(b, float)
    d = (b - a) / np.linalg.norm(b - a)
    side = np.array([-d[1], d[0]])
    pts = [a] + [a + (b - a) * k / n + side * amp * rng.uniform(-1, 1) for k in range(1, n)] + [b]
    line = [P(*q) for q in pts]
    return VGroup(VMobject(color=color, stroke_width=w * 3, stroke_opacity=.25).set_points_as_corners(line),
                  VMobject(color="#fff6cc", stroke_width=w).set_points_as_corners(line))


def person(head, color, hip, hand=None, knee=None, foot=None, r=.34, w=6):
    """Stick figure from key points; hand may be a list (two arms)."""
    hx, hy = head
    neck = (hx + (hip[0] - hx) * .22, hy - r)
    g = VGroup(circle(r, head, color, w), seg(neck, hip, color, w))
    sh = (neck[0] + (hip[0] - neck[0]) * .2, neck[1] + (hip[1] - neck[1]) * .2)
    hands = hand if isinstance(hand, list) else [hand or (sh[0] + .5, sh[1] - .6), (sh[0] - .45, sh[1] - .65)]
    for q in hands:
        g.add(path([sh, ((sh[0] + q[0]) / 2, (sh[1] + q[1]) / 2 - .16), q], color, w))
    if knee:
        g.add(path([hip, knee, foot], color, w), path([hip, (knee[0] - .15, knee[1] + .02), (foot[0] - .2, foot[1])], color, w))
    else:
        for dx in (-.32, .32):
            g.add(seg(hip, (hip[0] + dx, hip[1] - .85), color, w))
    g.add(Dot(P(hx + .11, hy + .05), radius=.035, color=color))
    return g


def slip(lines, pos, size=26, color=INK_DARK, fill=SLIP, tilt=0.0, pad=.24):
    """Telegram-style paper slip with a few short lines."""
    t = VGroup(*[text(s, color, size) for s in lines]).arrange(DOWN, buff=.08)
    box = sketch(Rectangle(width=t.width + 2 * pad + .1, height=t.height + 2 * pad, color="#9c8c66", stroke_width=3), .012)
    box.set_fill(fill, 1)
    shadow = box.copy().set_stroke(width=0).set_fill("#000000", .28).shift(P(.09, -.09))
    return VGroup(shadow, box, t.move_to(box)).rotate(tilt).move_to(P(*pos)).set_z_index(5)


def tape(pos, length, pattern, ink=INK_DARK, fill="#efe0b6", scale=1.0):
    """Paper telegraph tape with dots and dashes ('.', '-', ' ')."""
    g = VGroup(Rectangle(width=length, height=.5 * scale, color="#a8925c", stroke_width=3).set_fill(fill, 1))
    x, i = -length / 2 + .25, 0
    while x < length / 2 - .35:
        c = pattern[i % len(pattern)]
        wd = {".": .1, "-": .32, " ": .22}[c] * scale
        if c != " ":
            g.add(RoundedRectangle(width=wd, height=.1 * scale, corner_radius=.045 * scale, stroke_width=0).set_fill(ink, 1)
                  .move_to(P(x + wd / 2, 0)))
        x += wd + .1 * scale
        i += 1
    return g.shift(P(*pos))


def pole(x, base, height, color=WOOD):
    top = base + height
    return VGroup(seg((x, base), (x, top), color, 9), seg((x - .35, top - .12), (x + .35, top - .12), color, 7),
                  Dot(P(x - .28, top - .03), radius=.07, color="#9fd0c8"), Dot(P(x + .28, top - .03), radius=.07, color="#9fd0c8"))


def wire(points, sag=.22, color=COPPER, w=5):
    """Sagging wire through the given points; returns the curves."""
    g = VGroup()
    for (x1, y1), (x2, y2) in zip(points, points[1:]):
        g.add(VMobject(color=color, stroke_width=w).set_points_smoothly(
            [P(x1, y1), P((x1 + x2) / 2, (y1 + y2) / 2 - sag), P(x2, y2)]))
    return g


def current(path_group, n=5, color="#ffe27a", r=.075):
    g = VGroup()
    for m in path_group:
        for k in range(n):
            q = m.point_from_proportion((k + .5) / n)
            g.add(glow((q[0], q[1]), r * 2.6, color, .55, 4), Dot(q, radius=r, color=color))
    return g


def ground(pos, color, w=6):
    x, y = pos
    return VGroup(*[seg((x - s, y - d), (x + s, y - d), color, w) for s, d in ((.45, 0), (.29, .16), (.13, .32))])


def battery(pos, color, n=4, cell=.36):
    x, y = pos
    g = VGroup()
    for k in range(n):
        cx = x + (k - (n - 1) / 2) * (cell + .1)
        g.add(poly([(cx - cell / 2, y - .35), (cx + cell / 2, y - .35), (cx + cell / 2, y + .28), (cx - cell / 2, y + .28)],
                   color, "#5d86a8", .55, 4, k))
        g.add(seg((cx, y + .28), (cx, y + .5), color, 6))
        if k:
            g.add(seg((cx - cell - .1, y + .5), (cx, y + .5), COPPER, 4))
    return g


def key(pos, color, down=False):
    x, y = pos
    tip = y + (.28 if down else .45)
    return VGroup(poly([(x - .8, y), (x + .8, y), (x + .8, y + .2), (x - .8, y + .2)], color, WOOD, .9),
                  seg((x - .55, y + .42), (x + .6, tip), BRASS, 9), seg((x - .2, y + .2), (x - .2, y + .4), BRASS, 7),
                  circle(.17, (x + .68, tip + .1), color, 4, "#33302c"))


def magnet(pos, color):
    x, y = pos
    g = VGroup(poly([(x - .75, y), (x + .75, y), (x + .75, y + .2), (x - .75, y + .2)], color, WOOD, .9))
    for dx in (-.28, .28):
        g.add(poly([(x + dx - .17, y + .2), (x + dx + .17, y + .2), (x + dx + .17, y + .75), (x + dx - .17, y + .75)], color, COPPER, .7))
        for k in range(4):
            g.add(seg((x + dx - .17, y + .3 + k * .12), (x + dx + .17, y + .34 + k * .12), "#7a4417", 3))
    g.add(seg((x - .55, y + .95), (x + .55, y + .95), BRASS, 10), seg((x + .55, y + .95), (x + .72, y + .2), BRASS, 5))
    return g


def clock(pos, h, m, color, r=.62):
    x, y = pos
    g = VGroup(circle(r, pos, color, 5))
    for k in range(12):
        a = TAU * k / 12
        g.add(Line(P(x + .82 * r * np.sin(a), y + .82 * r * np.cos(a)), P(x + .94 * r * np.sin(a), y + .94 * r * np.cos(a)),
                   color=color, stroke_width=3))
    for frac, ln, wd in (((h % 12 + m / 60) / 12, .5, 7), (m / 60, .78, 4)):
        a = TAU * frac
        g.add(Line(P(x, y), P(x + ln * r * np.sin(a), y + ln * r * np.cos(a)), color=color, stroke_width=wd))
    return g


def mountains(points, fill="#0a111e", edge="#43557a"):
    return poly(list(points) + [(8.2, -5.2), (-8.2, -5.2)], edge, fill, 1, 4)


def spacecraft(pos, color, s=1.0):
    x, y = pos
    g = VGroup(poly([(x - .18 * s, y - .18 * s), (x + .18 * s, y - .18 * s), (x + .18 * s, y + .18 * s), (x - .18 * s, y + .18 * s)],
                    color, BRASS, .9, 3))
    for side in (-1, 1):
        a, b = x + side * .28 * s, x + side * .78 * s
        g.add(poly([(a, y - .13 * s), (b, y - .13 * s), (b, y + .13 * s), (a, y + .13 * s)], color, "#3f73b8", .85, 3),
              seg((x + side * .18 * s, y), (a, y), color, 3))
    g.add(seg((x, y + .18 * s), (x, y + .42 * s), color, 3), Dot(P(x, y + .44 * s), radius=.06 * s, color=color))
    return g


def earth(pos, r, color, land="#8fd694", sea="#3f86c9", op=1.0):
    x, y = pos
    g = VGroup(circle(r, pos, color, 4, sea, op))
    for k in ([(-.6, .3), (-.15, .65), (.15, .35), (-.1, .0), (-.45, .0)], [(.1, -.1), (.6, .0), (.55, -.4), (.2, -.65)]):
        g.add(poly([(x + r * a, y + r * b) for a, b in k], land, land, .9 * op, 2))
    return g


def cloud(center, rx, ry, color="#ff9d5c", op=.28, loops=4, seed=2):
    """Magnetised plasma cloud: soft blob with looped field lines."""
    rng = np.random.default_rng(seed)
    x, y = center
    g = VGroup()
    for k in range(14):
        a, d = rng.uniform(0, TAU), rng.uniform(0, .75)
        g.add(Circle(rng.uniform(.35, .65) * ry, stroke_width=0).set_fill(color, op * .55)
              .move_to(P(x + rx * d * np.cos(a), y + ry * d * np.sin(a))))
    for k in range(loops):
        s = 1 - k * .2
        g.add(sketch(Ellipse(width=1.9 * rx * s, height=1.7 * ry * s, color=color, stroke_width=4), .02, k).move_to(P(x, y)))
    return g
