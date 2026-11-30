"""Video 5 narration: one row per cue = (emotion tag, sentence, on screen, source ids from ARASTIRMA.md).
python metin.py  -> writes SENARYO.md. sahneler.py will import TEXT and DUYGU from here."""
from pathlib import Path

TITLE = "In 1859, a Solar Storm Made Telegraphs Spark"

SCENES = [
    ("Hook", "A spark in Washington", "night", [
        ("[mysterious]", "Washington, the evening of August twenty-eighth, eighteen fifty-nine. A telegraph operator named Frederick Royce is trying to reach Richmond.",
         "Date stamp; Royce at his desk, hand on an iron plate; wire running off to a label 'Richmond'", "S3"),
        ("", "He leans toward his receiver, and his forehead grazes a wire. The shock stuns him.",
         "Head leans in, touches the ground wire; spark; label 'sounder (receiver)'", "S3"),
        ("[surprised]", "An old man sitting across from him says he saw a spark of fire jump from Royce's forehead to the machine.",
         "Old man in a chair, spark replayed forehead to sounder; tag 'illustration'", "S3"),
        ("", "At first, Royce thought there was a storm down the line. But his magnet did not rattle or crack, as it would in a thunderstorm. So where did this electricity come from?",
         "Thought bubble: storm over 'Richmond?'; caption 'no rattle, no crack at the instrument'; question mark on the wire", "S3 S4"),
        ("[curious]", "To find out, we have to follow that trail out of the room, and up, about a hundred and fifty million kilometers.",
         "Camera follows the wire out of the window, up the sky, to a small Sun; '150 million km'", "S16"),
    ]),
    ("Telegraph", "How a telegraph works", "paper", [
        ("", "By eighteen fifty-nine, the world had strung more than a hundred and fifty thousand kilometers of telegraph wire.",
         "Wire looping around a globe; label 'more than 150,000 km'", "S4"),
        ("", "The idea is simple. A battery pushes electric current into a long wire.",
         "Battery cells, long wire on poles, current dots start moving", "S3"),
        ("", "Tap a key, and the circuit closes. Far away, the current turns a coil into a magnet, which pulls a small iron lever with a click.",
         "Key presses; coil lights up; lever snaps down; 'click'", "S3"),
        ("", "Both ends can be tied into the ground, and the Earth completes the loop.",
         "Ground symbols at both ends; dashed return path through the soil", "S3"),
        ("[suspenseful]", "The operator decides when current flows. But that week, something else was deciding too.",
         "Key at rest, current dots keep moving by themselves", "S3"),
    ]),
    ("August", "The sky on fire", "night", [
        ("", "On that same Sunday evening, one group in Vermont was told there was a big fire behind the mountain to the north.",
         "Mountain silhouette, red glow behind it, small figures pointing", "S4"),
        ("[amazed]", "It was the aurora. In places the sky turned blood red, with long streaks of light shooting upward.",
         "Aurora curtains rise: deep red with upward streaks", "S4"),
        ("", "On the other side of the world, it was already Monday. In Sydney, telegraph instruments jammed, and by evening the cause showed itself: the southern lights.",
         "Simple globe to Sydney; tag '29 Aug, local time'; jammed key; aurora australis", "S4"),
        ("", "In Springfield, Massachusetts, a flame jumped from a telegraph key to its iron frame. People could smell scorched wood and paint.",
         "Close-up key and iron frame, small gas-jet sized flame, smoke curl; tag 'Springfield'", "S3"),
        ("", "In Pittsburgh, the manager reported streams of fire at the key, and coils too hot to keep a hand on.",
         "Key throwing a stream of sparks; glowing coils; tag 'Pittsburgh'", "S3"),
        ("[serious]", "His point was clear. The batteries could not have done this.",
         "Battery crossed out; quote card 'could not have been produced by the batteries'", "S3"),
    ]),
    ("Carrington", "Two white lights on the Sun", "paper", [
        ("", "Four days later, on Thursday, September first, an English astronomer named Richard Carrington was recording sunspots.",
         "Calendar flips Aug 28 to Sep 1; observer at a telescope", "S1 S8"),
        ("", "His telescope threw an image of the Sun, about twenty-eight centimeters wide, onto a pale, coated glass plate.",
         "Telescope projecting a disk onto a straw-coloured plate; '28 cm' across the solar image", "S1"),
        ("", "One group of spots was enormous. At that scale, the planet Jupiter would just about cover its main part.",
         "Zoomed view of the spot group; Jupiter outline over its main part; Earth dot matching the northernmost detached spot", "S1"),
        ("[excited]", "At eighteen minutes past eleven, two patches of fierce white light broke out inside it.",
         "Clock 11:18; two white patches A and B flare up (positions schematic)", "S1"),
        ("", "Was stray light leaking into his equipment? He nudged the image, and saw this was something else entirely.",
         "Image shifts while the patches stay with the spot group; tag 'schematic'", "S1"),
        ("", "He ran to call a witness. He was back within sixty seconds, and it was already fading.",
         "Running figure, 60 s dial; patches dimmer", "S1"),
        ("", "Five minutes after it began, it was gone. In that time, the patches had travelled about fifty-six thousand kilometers.",
         "Patches drift from A, B to C, D and vanish; '5 min', '56,000 km'", "S1"),
        ("[impressed]", "Another observer, Richard Hodgson, saw it too. Carrington was careful not to compare notes with him first.",
         "Second telescope in Highgate with the same flash; two separate notebooks", "S1 S2"),
    ]),
    ("Needles", "One swallow", "paper", [
        ("", "Meanwhile, at Kew, instruments were photographing the small movements of Earth's magnetism.",
         "Magnetometer needle, light spot writing on photographic paper; tag 'illustration, not the Kew record'", "S1"),
        ("", "At about twenty past eleven, just as the flare appeared, the trace jumped.",
         "Trace makes a short kink aligned with the 11:20 mark", "S1"),
        ("[suspenseful]", "Then, before the next dawn, a great magnetic storm began.",
         "Time axis advances overnight; trace swings wildly", "S1 S7"),
        ("[thoughtful]", "Was the flare to blame? Carrington would not say. One swallow, he noted, does not make a summer.",
         "Quote card in handwriting: 'One swallow does not make a summer'; a swallow", "S1"),
        ("", "Firmly connecting flares and magnetic storms took until the twentieth century.",
         "Flare and magnetic storm joined by a dashed line, 'linked firmly only in the 20th century'", "S5"),
    ]),
    ("Breakfast", "Breakfast after midnight", "night", [
        ("[awe]", "On Thursday night, the sky lit up again, in many accounts even more vividly than before.",
         "Aurora returns, larger and multicoloured", "S4"),
        ("", "Newspapers reported that around one in the morning, ordinary print could be read by its light.",
         "Figure reading a newspaper by sky light; clock 1:00", "S4"),
        ("[amused]", "High in the Rocky Mountains, campers woke just after midnight. Some decided it was day, and started making breakfast.",
         "Bedrolls under open sky, figures, pan over a fire (illustration); clock just after 12", "S4"),
        ("", "Far to the south, a ship's crew recorded the glow off Central America, less than twelve degrees north of the equator.",
         "Map of the Americas with the equator; ship 'Sabine' at 11.5 N, 83.8 W (Caribbean coast) under a glow", "S6"),
    ]),
    ("NoBattery", "No battery needed", "paper", [
        ("", "When the Boston telegraph office opened at eight that morning, the wires were almost useless.",
         "Office clock 8:00; scrambled signal on the tape", "S3"),
        ("[curious]", "Then came an odd suggestion. Take the batteries off, and connect the wires straight to the ground.",
         "Boston battery unhooked and stays off, wire clipped to ground symbol", "S3"),
        ("", "Boston told Portland: please cut off your battery, and let us see if we cannot work with the auroral current alone.",
         "Map line Boston to Portland; speech slip from Boston", "S3"),
        ("", "Portland agreed, and asked: will you do the same? I have already done so, said Boston. How do you receive my writing?",
         "Reply slips alternate along the wire", "S3"),
        ("[delighted]", "Very well indeed, came the answer. Much better than when the batteries were on.",
         "Clean signal on the tape; both batteries lie disconnected", "S3"),
        ("[amazed]", "For more than two hours, a line about a hundred and seventy-five kilometers long worked without its batteries, on current from the storm.",
         "Messages flowing along the line; '2+ hours', 'about 175 km'", "S3"),
    ]),
    ("Cloud", "Light first, then the cloud", "night", [
        ("", "So what was going on? A solar flare is a burst of radiation. It moves at the speed of light, and reaches us in about eight minutes.",
         "Sun to Earth diagram, not to scale; light pulse; '8 min'", "S17 S19"),
        ("", "But a big eruption can also hurl out a coronal mass ejection: a billion tons or more of charged gas, carrying its own magnetic field.",
         "Cloud with looped field lines leaves the Sun", "S9 S10"),
        ("", "Such a cloud usually needs several days to get here. In eighteen fifty-nine, it took less than eighteen hours.",
         "Two travel bars: 'several days' and '< 18 h'", "S10 S5 S7"),
        ("[impressed]", "On average, that is more than two thousand kilometers every second.",
         "'> 2,000 km/s' beside the cloud", "S5 S7 (calculation)"),
    ]),
    ("Twist", "Wait. Check the date", "paper", [
        ("[suspenseful]", "But wait. Look again at the date of Royce's spark.",
         "Callback: the Hook drawing returns with its date stamp", "S3"),
        ("[dramatic]", "August twenty-eighth. Carrington saw his flare on September first. That flare could not have caused it.",
         "Timeline: spark Aug 28, flare Sep 1; arrow from flare back to spark is crossed out", "S1 S3"),
        ("", "There were two storms. An earlier eruption, which nobody recorded, probably left the Sun around August twenty-seventh.",
         "Dashed unseen eruption at about Aug 27 leading to storm 1; label 'inferred'", "S6"),
        ("", "Carrington's flare belongs to the second one: the breakfast after midnight, and the telegraph without batteries.",
         "Flare -> inferred cloud (dashed) -> storm 2, with breakfast pan and unhooked battery icons", "S1 S5 S6"),
    ]),
    ("Induction", "From sky to wire", "night", [
        ("", "Now, the wire. A cloud like that pours energy into the space around Earth, especially when its magnetic field points opposite to ours.",
         "Earth with field lines; cloud field arrow opposite to Earth's arrow", "S10"),
        ("", "Our planet's magnetic field starts to shift and shake.",
         "Field lines squeeze and wobble", "S10 S11"),
        ("", "A changing magnetic field creates an electric field in the ground.",
         "Cross-section of ground; electric field arrows appear", "S11 S18"),
        ("", "Where rock resists the current, a long, grounded wire offers an easier path. And the longer the wire, the more voltage adds up.",
         "Grounded line; current takes the wire; voltage bar grows with length", "S11"),
        ("[impressed]", "In some storms, over rock that conducts poorly, it can exceed ten volts per kilometer. Over a hundred kilometers, ten volts each adds up to a thousand volts.",
         "100 km ticks along the wire; '100 km x 10 V per km = 1,000 V'; tag 'modern example, not an 1859 measurement'", "S11"),
        ("", "In Boston, the current came in waves that kept reversing. With batteries on, one wave added too much, and the next cancelled them out.",
         "Reversing wave about zero, then added to battery level: too high, then near zero; tag 'illustration'", "S3"),
        ("", "Take the batteries away, and for stretches at a time, the waves alone could work the line.",
         "Battery removed; wave stays inside the working band at intervals; callback to the Boston slips", "S3"),
    ]),
    ("Again", "It can happen again", "paper", [
        ("", "How strong was it? A magnetometer in Bombay recorded an enormous plunge.",
         "Bombay marker; schematic trace diving; tag 'illustration'", "S5 S6"),
        ("[thoughtful]", "Yet estimates of its strength differ widely, partly because researchers read that Bombay record in different ways. It was extreme, but probably not unique.",
         "Two bars: 'about 850-1,050 (hourly averages)' and 'about 1,760 (peak estimate, 2003)', Dst below zero; 'not unique?'", "S7 S5 S6"),
        ("[serious]", "And a weaker storm can do real damage. On March thirteenth, nineteen eighty-nine, at about a quarter to three in the morning, Quebec's power grid failed.",
         "Map of Quebec lights going out; clock about 2:45", "S12 S8 S11"),
        ("", "About six million people lost electricity, for roughly nine hours.",
         "'6 million people', '~9 hours'", "S13 S12"),
    ]),
    ("Miss", "The one that missed", "night", [
        ("[suspenseful]", "On July twenty-third, twenty twelve, a giant solar cloud tore across Earth's orbit.",
         "Orbit diagram, not to scale; fast cloud crosses the orbit", "S8"),
        ("", "Earth wasn't there. The cloud hit a NASA spacecraft instead, and the spacecraft measured it.",
         "Earth elsewhere on the orbit; spacecraft 'STEREO-A' engulfed", "S8"),
        ("", "Scientist Daniel Baker said that if the eruption had occurred only one week earlier, Earth would have been in the line of fire.",
         "The same cloud drawn dashed, aimed at Earth, labelled 'one week earlier?'", "S8"),
        ("[serious]", "Had it hit, he said, we would still be picking up the pieces. That was in twenty fourteen.",
         "Exact quote card: 'If it had hit, we would still be picking up the pieces' (2014)", "S8"),
        ("", "How likely is another giant like that? Scientists disagree. Well-known estimates range from about one percent to about twelve percent per decade.",
         "Scale 0-15 percent: '~0.9% (2019 study; range 0.46-1.88)' and '~12% (Riley, 2012)'", "S13 S8"),
    ]),
    ("Watch", "An early warning", "night", [
        ("", "The difference today is that we are watching. Telescopes in space can see an eruption leave the Sun.",
         "Coronagraph view: dark disk, cloud expanding", "S9 S14"),
        ("", "And about one and a half million kilometers toward the Sun, spacecraft such as NOAA's Solar One sample the solar wind before it reaches us.",
         "Sun, L1 point with spacecraft, Earth, not to scale; '1.5 million km'", "S14 S15"),
        ("[warmly]", "When the shock ahead of a cloud sweeps past that point, we often get fifteen to sixty minutes of final warning, and less for the very fastest.",
         "Shock front passes the spacecraft; signal runs ahead; '15-60 min, less for the fastest'", "S9 S14"),
        ("[wistful]", "Frederick Royce got no warning. Just a spark.",
         "Final callback: the Hook drawing, spark in slow motion under aurora", "S3"),
        ("", "If you had only that last warning, what would you protect first? Tell me in the comments.",
         "Question handwritten over the wire", "-"),
    ]),
]

TEXT = {key: [row[1] for row in rows] for key, _, _, rows in SCENES}
DUYGU = {f"{key}_{i}": row[0] for key, _, _, rows in SCENES for i, row in enumerate(rows) if row[0]}

HEADER = """# Script: {title}

Generated by `metin.py` (edit the text there). Status: script and sample frames approved (2026-11-30); animated scenes in `sahneler.py`; on-screen texts independently checked and fixed 2026-11-30. No video yet.

- Audience: English-speaking viewers curious about space; no physics background.
- Big question: how could something on the Sun put electricity into wires on Earth?
- Type: O (event). Backbone: open inside the event -> what people saw -> explanation -> what it means today.
- ABT: The telegraph obeyed its batteries, **but** in 1859 the wires carried current nobody had sent, **so** we had to learn that the Sun can drive electricity through the ground.
- Estimated length: {mins} ({words} words, {chars} characters; estimate from video 4's speaking rate, not measured).
- Visual language (new for this video): "night wire": glowing aurora curtains and one persistent telegraph wire on the night board; telegraph tape, quote slips and dated stamps on the paper board.

## Hook drafts
1. **Chosen:** Royce's forehead spark in Washington (concrete, physical, verified in a primary source).
2. Boston asks Portland to unplug the battery, and the message still arrives (kept as the first peak).
3. Campers in the Rocky Mountains start breakfast after midnight.

## Open-loop ledger
| Question | Opened | Closed |
|---|---|---|
| Where did the electricity come from? | Hook | Induction |
| Was the flare to blame? | Needles | Cloud / Twist |
| How can a telegraph run without batteries? | NoBattery | Induction |
| Why did sparks come before the flare? | Twist | Twist (stated as probable) |
| Could it happen again? | Again | Miss / Watch |

## Title options
1. **In 1859, a Solar Storm Made Telegraphs Spark** (recommended; channel list)
2. The Day the Sun Powered the Telegraph
3. This Telegraph Worked Without a Battery

## Thumbnail sketches
- A (recommended): "NO BATTERY" + unhooked battery, glowing wire, red-green aurora.
- B: "SPARKS FROM THE SKY" is too long; "SKY SPARKS" + telegraph key throwing sparks.
- C: "1859" + huge Sun with two white patches and a tiny wire.
"""


def main():
    words = sum(len(s.split()) for v in TEXT.values() for s in v)
    chars = sum(len(s) for v in TEXT.values() for s in v)
    sec = words * 515 / 1132                      # video 4: 1132 words = 8:35
    out = [HEADER.format(title=TITLE, mins=f"about {int(sec // 60)}:{int(sec % 60):02}", words=words, chars=chars)]
    t = 0.0
    out.append("## Scenes\n| # | Start (est.) | Scene | Board |\n|---|---|---|---|")
    for n, (key, title, board, rows) in enumerate(SCENES, 1):
        out.append(f"| {n} | {int(t // 60)}:{int(t % 60):02} | {title} (`{key}`) | {board} |")
        t += sum(len(r[1].split()) for r in rows) * 515 / 1132
    out.append("\n## Sentence table (narration, screen, source)")
    for n, (key, title, board, rows) in enumerate(SCENES, 1):
        out.append(f"\n### {n}. {title} (`{key}`)\n| Cue | Tag | Narration | On screen | Source |\n|---|---|---|---|---|")
        out += [f"| {key}_{i} | {tag} | {s} | {screen} | {src} |" for i, (tag, s, screen, src) in enumerate(rows)]
    (Path(__file__).parent / "SENARYO.md").write_text("\n".join(out) + "\n", encoding="utf-8")
    print(len(SCENES), "scenes", sum(map(len, TEXT.values())), "cues", words, "words", chars, "chars,", len(DUYGU), "tags")


if __name__ == "__main__":
    main()
