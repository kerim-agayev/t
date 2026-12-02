"""Channel 8, video 2: the Rosetta Stone and its decipherment. Sources: ARASTIRMA.md; text mirrors SENARYO.md section 3-4.
TEXT: subtitle text (scene -> lines). SESLE: spelling sent to the voice. DUYGU: tag sent only to the voice."""

TEXT = {
    'Hook': [
        'In the summer of 1799, French soldiers working on an old fort near the Egyptian town of Rosetta pulled a broken slab of dark stone out of a wall.',
        'On its face, one text was carved three times. The top in hieroglyphs. The middle in a flowing script. The bottom in Greek.',
        'And scholars could read Greek. So the oldest puzzle in Egypt was solved by lunchtime, right?',
        "It took twenty-three more years. It took a second stone, a dead king's name, and a long detour through an old Egyptian language written with Greek letters.",
        "Today you'll see how the code was broken, sign by sign. And before the end, you'll read a pharaoh's name yourself.",
    ],
    'Silence': [
        'To see why it was so hard, go back to an island in the Nile called Philae.',
        'On the twenty-fourth of August, 394, someone carved a figure of a god there, with a short text in hieroglyphs. It hopes to last "for all time and eternity".',
        'It is the last dated hieroglyphic inscription we know. The everyday script, demotic, lasted a little longer: its last known line at Philae dates from 452.',
        'Egypt became Christian. The temples lost their priests. And Coptic, Egyptian written in an alphabet borrowed from Greek, took over.',
        'From the last dated inscription to 1822 is more than fourteen hundred years.',
        'But people never stopped staring at the signs. In late antiquity, a writer called Horapollo explained them as symbols. A goose, he said, meant "son".',
        'In the 1600s, the Jesuit scholar Athanasius Kircher filled books with grand translations. Almost all of them were guesswork.',
        "They all made the same assumption: that each picture was an idea. Keep that in your pocket. It's the trap.",
    ],
    'Find': [
        'The stone from Rosetta changed the game, because of what it says.',
        "It's a decree. On the twenty-seventh of March, 196 BC, priests gathered at Memphis to honour the young king Ptolemy the Fifth.",
        'And the Greek text ends by ordering the decree to be set up on a stela of hard stone, "in sacred and native and Greek characters".',
        'Sacred: hieroglyphs. Native: demotic. So the three bands were the same decree. A translation, carved in stone.',
        'The French did not keep it. After their army surrendered in Egypt in 1801, the stone went to Britain, and by 1802 it was in the British Museum.',
        'But copies of the inscription travelled: drawings, prints, plaster casts. Across Europe, scholars sat down to crack it.',
    ],
    'Fail': [
        'Their first idea was the obvious one. Find a word in the Greek. Find the same spot in the hieroglyphs. Match them up.',
        "It didn't work. Here's why.",
        'The top of the stone is broken off. Only fourteen lines of hieroglyphs survive, against thirty-two of demotic and fifty-four of Greek.',
        'Champollion later counted. The surviving hieroglyphs use one thousand four hundred and nineteen signs, for a passage of about four hundred and eighty-six Greek words. If every picture were a word, the numbers would not fit.',
        'In 1802, two scholars had more luck with the middle script. Silvestre de Sacy found a few names in the demotic.',
        'The Swedish diplomat Johan Åkerblad went further and drew up a demotic alphabet. About half of his letters were right.',
        'Notice what worked: names. A name has to be spelled out by sound. You can\'t draw a picture of "Ptolemy".',
    ],
    'Young': [
        'That was the opening the English scholar Thomas Young used, from 1814.',
        'On the stone, a few groups of signs sit inside an oval ring. Where they appear, the Greek mentions Ptolemy.',
        'Young matched the ring to the name and gave sound values to its signs. Several were right.',
        'But he went wrong in two ways. He thought some signs stood for whole syllables. And he thought sound-signs were used only to spell foreign names, like Greek kings. Underneath, he believed, the real Egyptian script was still symbolic.',
        'Years earlier, in France, a young man was getting nowhere. In 1809, Jean-François Champollion, eighteen years old, wrote to his brother about the stone\'s Egyptian text: "I am convinced that no one will ever manage to explain it entirely."',
        'His brother had a suggestion. Translate the Greek into Coptic, and compare.',
    ],
    'Names': [
        'Coptic was the key that Champollion carried. He studied it for years. But he still needed a second name to test against Ptolemy.',
        'It came from another stone. In 1815, the collector William Bankes acquired an obelisk at Philae. It came with a Greek inscription on its base, and hieroglyphs on the shaft.',
        'The Greek, a petition from priests, named King Ptolemy and two queens called Cleopatra. And on the obelisk there were two rings.',
        'In January 1822, Champollion got a copy. Now he could lay two names side by side.',
        'Ptolemy: P, T, O, L, M, Y, S. Cleopatra: K, L, E, O, P, A, T, R, A.',
        'If the signs are sounds, the shared letters should match. P, O, L.',
        'Try it. In "Ptolemy" the L is the fourth sign. In "Cleopatra" it\'s the second. Which picture sits in both places?',
        'A lion at rest. Champollion\'s own words: "lion en repos".',
        'The rectangle for P matches. The loop he called a flower, for O, matches.',
        'And the T? In Ptolemy it\'s a half-circle. In Cleopatra, an open hand. Two signs, one sound, Champollion concluded. So this was no neat alphabet either.',
        "Letter by letter, he built a short list of sound-signs. He wrote it up in a letter to the Academy's permanent secretary, Bon-Joseph Dacier, dated the twenty-second of September 1822, and read it aloud to the Academy five days later.",
        'There\'s a story that on the day it clicked, he shouted "I\'ve got it!" and fainted. It was first printed in 1856, by an early biographer. Nice. But it\'s a story.',
    ],
    'Ramesses': [
        'But look at whose names he had read. Ptolemy. Cleopatra. Greek rulers of Egypt.',
        "That was exactly Young's theory: sounds for foreigners. In his 1822 letter, Champollion said the older monuments still resisted him, though he already suspected sound-signs were far older.",
        'The real test was a native pharaoh, centuries older.',
        'By September 1822, he had copies from the temple of Abu Simbel, drawn by the architect Jean-Nicolas Huyot.',
        'In one ring: a sun disc. In Coptic, the sun is "Ray", Ra. Then a sign he read as M, and two signs for S.',
        'Ra, M, S, S. And "mise", in Coptic, means "to give birth". Ra-mes-su: "Ra is the one who bore him". Ramesses.',
        'This was the turn. An Egyptian name, from long before the Greeks, spelled partly in sounds.',
        'So the sound-signs ran through the whole script. In 1824 Champollion described the system as "figurative, symbolic and phonetic, all at once".',
        'Go back to the stone. Some signs spell sounds. Some stand for whole words. Some are silent markers that tell you what kind of word you are reading.',
        'Horapollo was partly right: some signs are ideas. Young was partly right: some are sounds. The answer was both, at once.',
    ],
    'End': [
        'Who deserves the credit? People still argue.',
        'Champollion wrote that guessing a ring says Ptolemy is no discovery. "A real discovery would be to have actually read this name."',
        'Back in 1822, Young had written to a friend that if Champollion had borrowed an English key, "the lock was so dreadfully rusty that no common arm would have had strength enough to turn it".',
        "And in his own 1822 letter, Champollion credits Young with the values of four signs.",
        'Champollion finally saw Egypt in 1828. He died in Paris in 1832, aged forty-one.',
        'The stone is still in London. The British Museum says twenty-eight copies of the decree are known, twenty-one of them in Egypt.',
        "In 2022, Egyptian scholars petitioned for its return, calling it a spoil of war. The Museum points to the 1801 surrender treaty, and says Egypt's government has not asked for it back.",
        "In 1809, Champollion wrote that no one would ever explain it entirely. Thirteen years later, he read a pharaoh's name.",
        'So was the stone the key? Or just the first clue?',
    ],
}

DUYGU = {'Hook_0': '[mysterious]', 'Hook_2': '[playfully]', 'Hook_3': '[serious]', 'Silence_1': '[wistful]', 'Silence_7': '[suspenseful]',
         'Find_0': '[excited]', 'Fail_1': '[serious]', 'Fail_6': '[curious]', 'Young_4': '[thoughtful]', 'Names_6': '[playfully]',
         'Names_7': '[amused]', 'Names_11': '[amused]', 'Ramesses_2': '[suspenseful]', 'Ramesses_6': '[amazed]', 'Ramesses_9': '[awe]',
         'End_0': '[thoughtful]', 'End_7': '[wistful]', 'End_8': '[warmly]'}

ARA = {'End_8': 12}  # wordless end-screen outro after the last line (root rule)

# Pronunciation spellings for the voice only (subtitles keep TEXT). Applied to every line that contains them.
_OKU = {'Jean-François Champollion': 'Zhon Fron-swah Shom-pol-yon', 'Champollion': 'Shom-pol-yon', 'Åkerblad': 'Oaker-blahd',
        'Horapollo': 'Hora-pollo', 'Kircher': 'Keer-kher', 'Bon-Joseph Dacier': 'Bon-Zho-zef Dah-see-ay', 'Jean-Nicolas Huyot': 'Zhon Nee-co-lah Wee-yo',
        'Silvestre de Sacy': 'Seel-vestr duh Sah-see', '"lion en repos"': '"lee-on on ruh-po"', 'Ra-mes-su': 'Rah, mess, soo', '"mise"': '"mee-seh"',
        'Philae': 'Fy-lee', 'Bankes': 'Banks'}
SESLE = {}
for _s, _ls in TEXT.items():
    for _i, _t in enumerate(_ls):
        _v = _t
        for _a, _b in _OKU.items():
            _v = _v.replace(_a, _b)
        if _v != _t:
            SESLE[f'{_s}_{_i}'] = _v
# fixes after the audio check (whisper heard "some" and "monument")
SESLE['Silence_5'] = 'But people never stopped staring at the signs. In late antiquity, a writer called Hora-pollo explained them as symbols. A goose, he said, meant... "son".'
SESLE['Ramesses_1'] = "That was exactly Young's theory: sounds for foreigners. In his 1822 letter, Shom-pol-yon said the older monuments... still resisted him, though he already suspected sound-signs were far older."
