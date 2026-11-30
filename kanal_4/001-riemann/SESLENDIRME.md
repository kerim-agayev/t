# Seslendirme

ElevenLabs `eleven_v4`, ses kimliği `ELEVENLABS_VOICE_ID`. Metin yaklaşık 5516 karakter; köşeli etiketler yalnız sese gider.
`kanal_4/` içinde (Git Bash). Anahtar yalnız `../.env` dosyasında (git dışı).
```bash
set -a; . ../.env; set +a
.venv/Scripts/python eleven.py 001-riemann
.venv/Scripts/python render.py 001-riemann final
.venv/Scripts/python belge.py 001-riemann
```

### Kanca
- `Kanca_0.mp3` [mysterious] In November 2026, a computer checked a proof of one of the most famous unsolved problems in mathematics.
- `Kanca_1.mp3`  The verdict: correct.
- `Kanca_2.mp3` [curious] There's just one strange thing.
- `Kanca_3.mp3`  On November 22, mathematician Daniel Litt wrote that the proof was exceedingly likely to be correct, but that no human understood it yet.
- `Kanca_4.mp3`  So how can something be known, if nobody fully understands it?

### Soru
- `Soru_0.mp3`  Start with prime numbers: two, three, five, seven, eleven. Whole numbers greater than one that divide only by one and themselves.
- `Soru_1.mp3`  They show up in an irregular way. Sometimes two arrive close together, sometimes there's a long gap.
- `Soru_2.mp3` [curious] Mathematicians can still estimate how many primes there are up to any size. But how far off can that estimate be?
- `Soru_3.mp3`  In 1859, Bernhard Riemann proposed an idea that, if true, keeps that error tightly under control.
- `Soru_4.mp3`  It says that certain special points of a function, infinitely many of them, all sit on one straight line.
- `Soru_5.mp3`  Computers have checked more than twelve trillion of those points. Every one was on the line.
- `Soru_6.mp3` [suspenseful] But checking examples is not a proof. The next point could always be the exception.

### Olay
- `Olay_0.mp3`  On November 20, a mathematician named Levent Alpöge released a proof.
- `Olay_1.mp3`  He works at Anthropic, and he built it together with the company's AI, Claude.
- `Olay_2.mp3` [curious] So did the AI just solve it alone? Not according to the accounts we have.
- `Olay_3.mp3`  The work took about six weeks of back and forth.
- `Olay_4.mp3`  One mathematician stressed that he didn't just push a button and wait.
- `Olay_5.mp3` [impressed] But listen to how Alpöge describes the end: Claude far outpaced me near the finish line.
- `Olay_6.mp3`  He says he guided them to the right setup. Then Claude began to leave him in awe.
- `Olay_7.mp3` [amazed] Another mathematician, Ken Ono, called it a landmark: it really doesn't get bigger than this.

### Guven
- `Guven_0.mp3`  The proof wasn't published as an article. It was published as code.
- `Guven_1.mp3`  The first release was about seventeen million lines, in a language called Lean. Five days later, a much shorter version appeared.
- `Guven_2.mp3`  In Lean, every step of an argument has to follow strict logical rules, and a small program checks each one.
- `Guven_3.mp3` [serious] The checker doesn't care who wrote a step, or whether it sounds convincing. If one link fails, the proof is rejected.
- `Guven_4.mp3` [suspenseful] But what if the code proves the wrong sentence? So people compared it with a standard statement of the Riemann Hypothesis that experts had already vetted. Match.
- `Guven_5.mp3`  And what if the checker has a bug? So they used several different checkers, written in different programming languages.
- `Guven_6.mp3`  The day after the release, the teams behind Lean and its math library announced full confidence that the proof is correct.
- `Guven_7.mp3` [serious] But one group had pushed back the day before. The Association for Human Mathematics said that, at that time, no mathematician could confirm with full certainty that the proof was correct.
- `Guven_8.mp3`  So that confidence didn't depend on someone understanding the whole proof. It came largely from machine checks, set up and reviewed by people.

### Eksik
- `Eksik_0.mp3` [thoughtful] For mathematicians, that's only half the job. A proof is also supposed to show why something is true.
- `Eksik_1.mp3`  Within days, long written accounts began to appear, some of them made with AI help. As of November thirtieth, we found none that had been independently verified.
- `Eksik_2.mp3`  On release day, Alpöge himself called the argument incredibly long, and predicted it would be massively simplified.
- `Eksik_3.mp3`  He also wrote that, on his path, he had just taken a step, and that he intends to do his best to understand it, and to write it properly.
- `Eksik_4.mp3` [thoughtful] So the hardest part may be shifting, from finding an answer to understanding it.

### Degismeyen
- `Degismeyen_0.mp3`  You may have seen posts saying this breaks the encryption that protects the internet. Scientific American asked what it means for encryption, and its answer was: nothing much.
- `Degismeyen_1.mp3`  A common lock, called RSA, depends on how hard it is to split a huge number back into its prime factors. The magazine explains that this result doesn't give a way to break it.
- `Degismeyen_2.mp3` [amused] And the famous one million dollar prize? Not yet.
- `Degismeyen_3.mp3`  Before the Clay Institute will even consider it, it needs publication in a qualifying outlet, at least two years since then, and general acceptance by mathematicians.

### Gelecek
- `Gelecek_0.mp3` [curious] So what could this mean for the rest of us? Nobody knows yet. But three questions are worth watching.
- `Gelecek_1.mp3`  First: does this speed carry over to other fields? Math has a rare advantage: here, a computer could check the answer.
- `Gelecek_2.mp3`  A new medicine can't be approved by a proof checker. It normally has to be tested in people.
- `Gelecek_3.mp3`  And the researcher Gary Marcus argues it's not at all obvious that this success will generalize to open-ended problems.
- `Gelecek_4.mp3`  Second: what happens when we rely on answers we can't follow? Checked code is one thing. An ordinary chatbot reply is not checked like this.
- `Gelecek_5.mp3` [serious] The International AI Safety Report warns that people may over-rely on AI outputs, even when they are wrong.
- `Gelecek_6.mp3`  Third: who gets to do this? One estimate says that at the end of 2025, five tech companies held about seventy-one percent of the world's AI computing power.
- `Gelecek_7.mp3`  And people? The same safety report notes studies finding declining employment for early-career workers in the most exposed occupations, while other studies found no evidence of a link between an occupation's AI exposure and employment in that occupation.
- `Gelecek_8.mp3` [thoughtful] If beginners do less of the hard work, how will tomorrow's experts learn to understand?

### Fener
- `Fener_0.mp3` [wistful] Alpöge wrote that losing this problem felt like losing a guiding light. But he also saw in it a dawn of something far greater.

### Bitis
- `Bitis_0.mp3`  Maybe both are true. A machine can now help tell us that something is true.
- `Bitis_1.mp3` [warmly] Understanding why is still our job, at least for now.
- `Bitis_2.mp3` [curious] So here's my question for you: would you trust an answer that no one can fully explain yet? Tell me why.
