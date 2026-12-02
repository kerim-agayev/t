# Research: Rosetta Stone, 1822 - how Champollion read hieroglyphs (channel 8, video 2)

Status 2026-12-02: first research pass by one subagent. It opened the sources (WebFetch, plus curl/grep on the archive.org OCR of the *Précis* and pypdf on the Devauchelle slides). Levels: primary (Champollion's own texts) / scholar (Collège de France lecture, Robinson) / secondary (press, museum-adjacent) / summary (Wikipedia). **UNOPENED** = seen only in a search snippet, so do not use it in narration until opened. Before approval 1: run your own sentence-to-source check and an independent review.

Blocked during research (retry or replace): britishmuseum.org blog and collection object EA24 (403 on WebFetch; a curl retry was refused by the permission system), Smithsonian (403), Smarthistory (403), Open Book Publishers / Robinson's chapter "Duelling with Champollion" (405 on both the xhtml and the pdf), natureasia Robinson article (404), Gutenberg Budge 1913 (503), National Trust collections object 1257614.1 (404), Louvre-Lens booklet and Polis 2022 PDF (over the 10 MB limit), Wikisource English translation (404).

Main sources opened:
- **Lettre** = Champollion, *Lettre à M. Dacier* (1822), fr.wikisource: https://fr.wikisource.org/wiki/Lettre_%C3%A0_M._Dacier_relative_%C3%A0_l%E2%80%99alphabet_des_hi%C3%A9roglyphes_phon%C3%A9tiques
- **Précis** = Champollion, *Précis du système hiéroglyphique* (1824), archive.org OCR: https://archive.org/download/prcisdusystm00cham/prcisdusystm00cham_djvu.txt
- **Devauchelle** = D. Devauchelle, "la Pierre de Rosette est-elle vraiment la clé de l'énigme ?", Collège de France lecture slides, 4 Oct 2022: https://www.college-de-france.fr/sites/default/files/media/document/2022-10/Devauchelle%20_Rosette%20CdF%20conf%C3%A9rence%20octobre%202022.pdf
- **WP-RS** = https://en.wikipedia.org/wiki/Rosetta_Stone ; **WP-Dec** = https://en.wikipedia.org/wiki/Decipherment_of_ancient_Egyptian_scripts ; **WP-JFC** = https://en.wikipedia.org/wiki/Jean-Fran%C3%A7ois_Champollion
- **PBS/AP** = https://www.pbs.org/newshour/world/egyptians-call-on-british-museum-to-return-the-rosetta-stone (AP, Nov 2022)

## 1. The script dies (394 / 452)
| Claim | Source | Level | Wording / note |
|---|---|---|---|
| Last dated hieroglyphic inscription: Philae, 24 Aug AD 394, Graffito of Esmet-Akhom (figure of Mandulis, hieroglyphic + demotic text) | https://en.wikipedia.org/wiki/Graffito_of_Esmet-Akhom (cites Parkinson 1999; Dijkstra 2008; Cruz-Uribe 2010) | summary | "carved on 24 August AD 394"; dated "Birthday of Osiris", year 110 of Diocletian. Hieroglyphic text hopes it lasts "for all time and eternity" |
| Last known demotic: Philae, 11 Dec 452, "the feet of Panakhetet the lesser" | same + WP-Dec | summary | WP-Dec: "inscribed there in AD 452" |
| Why it was lost: temple priesthoods died out, Egypt became Christian, Coptic (a Greek-derived alphabet) replaced demotic | WP-Dec | summary | "came to supplant demotic" |
| Arithmetic: 394 to 1822 = 1,428 years; 452 to 1822 = 1,370 | own calculation | - | "about 1,400 years" is fair for "nobody could read it". Say "the last known inscription": these are the last *dated* ones, and reading knowledge may have faded earlier |
| Later scholarship: from 404 BCE to 394 CE hieroglyphic texts were written in "Traditional Egyptian" | Scalf lecture notes (M.-T. Trinh, 2026), citing escholarship.org/uc/item/8g73w3gp | scholar notes | background only |

## 2. Wrong ideas before (symbolic reading)
| Claim | Source | Level | Wording / note |
|---|---|---|---|
| Horapollo, *Hieroglyphica*: explained signs allegorically, e.g. goose = "son"; the goose was really used because the two words shared consonants | WP-Dec (cites Iversen 1993) | summary | Some meanings are right, but more are wrong |
| Horapollo's date **disagrees** between pages: "probably written in the fourth century AD" (WP-Dec) vs "5th-century" with "almost 200 glyphs" (WP-RS) | WP-Dec, WP-RS | summary | say "late antiquity" |
| Athanasius Kircher (17th-c. Jesuit): guesswork translations; "perhaps unfairly, the symbol of all that is absurd and fantastic" | WP-Dec (quoting Bierbrier 2012) | summary | Same page: he was "the first European to correctly identify a phonetic value for a hieroglyph". Fair telling: wrong method, one real insight (Coptic link) |
| Why they failed: they assumed each sign was a pure idea or symbol | Lettre / Précis (Champollion's framing) | primary | see sect. 5. Précis line: the system is "figuratif, symbolique et phonétique à-la-fois" |

## 3. The Stone
| Claim | Source | Level | Wording / note |
|---|---|---|---|
| Found July 1799 near Rosetta (Rashid) by French officer Pierre-François Bouchard during work at Fort Julien; Col. d'Hautpoul in charge nearby | WP-RS | summary | the exact day varies by account (not checked); the BM page is blocked |
| Granodiorite; 112.3 x 75.7 x 28.4 cm; about 760 kg | WP-RS | summary | BM object page blocked. AP/PBS calls it "dark grey granite", which is a loose term. **Not basalt** (Budge-era wording, unverified here) |
| Decree issued by "a congress of priests who gathered at Memphis", year 9 of Ptolemy V, 27 March 196 BC | WP-RS; Devauchelle slide 2: "Décret de Memphis, an 9 de Ptolémée V Épiphane = 27 mars 196 a.C." | scholar | date line (Greek): "the fourth of the month of Xandikos, according to the Egyptians the 18th Mekhir" (Fordham Sourcebook, https://sourcebooks.web.fordham.edu/ancient/rosetta-stone-translation.asp, translator unnamed) |
| Surviving lines: hieroglyphic 14, demotic 32, Greek 54 (first 27 complete) | WP-RS | summary | the top of the stone is lost |
| How many hieroglyphic lines the full stele had is **disputed**: BM reconstruction 28; Fr. Hoffmann (email, 9 Jan 2022) says 26 | Devauchelle slide 8 | scholar | "Il n'y avait donc pas 28, mais seulement 26 lignes hiéroglyphiques. Ici aussi, le BM s'est trompé". Not needed in the video; avoid stating an original line count |
| Last Greek line: the decree to be inscribed "on a stela of hard stone in sacred [hieroglyphic] and native [demotic] and Greek characters" and set up in temples | Fordham Sourcebook | secondary (transl.) | Part of the Greek is restored: say "the Greek text ends by ordering..." |
| The Greek calls the scripts sacred / native (demotic); Herodotus II.36 already said the Egyptians had "deux sortes d'écritures... sacrée... populaire" | Devauchelle slide 19 (quoted on the title page of de Sacy 1802) | scholar | nice framing |
| Capitulation of Alexandria, 30 Aug 1801 (Menou to British and Ottomans); landed at Portsmouth Feb 1802; shown at the BM since June 1802 | WP-RS | summary | WP uses "Capitulation", not "Treaty". AP/PBS: "1801 surrender deal" |
| Painted on its sides: "Captured in Egypt by the British Army in 1801" / "Presented by King George III" | WP-RS | summary | check against a BM photo before showing it |
| Other copies: BM says **28 copies of the decree are known, 21 in Egypt** | PBS/AP (BM statement, 2022) | secondary | strong, quotable figure |
| Named related stelae: Nubayrah (Cairo CG 22188, "décret de Memphis, Nobaireh, an 23 de Ptolémée V, 29 avril 182 av. J.-C."), used to reconstruct the Stone's top | Devauchelle slide 7 | scholar | **careful**: the Nubayrah stele is dated year 23 (182 BC). WP-RS lists Nubayrah, Elephantine, Noub Taha and Philae as related texts. Which ones copy the 196 BC decree itself is not verified |
| Canopus decree (238 BC, Ptolemy III) is a similar older trilingual priestly decree | Devauchelle slide 6 | scholar | used for the shape of the top (rounded) |

## 4. Repatriation (neutral)
| Claim | Source | Level | Wording / note |
|---|---|---|---|
| Hawass (then head of the SCA) asked for its return in July 2003: "icon of our Egyptian identity"; 2005: the BM gave Egypt a replica; Dec 2009: offered to drop the claim for a loan; renewed the demand Aug 2022 | WP-RS | summary | |
| 2022: Monica Hanna's petition (4,200 signatures) calls it a "spoil of war"; Hawass's near-identical petition has more than 100,000 signatures | PBS/AP | secondary | Hawass: "The Rosetta stone is the icon of Egyptian identity." |
| BM: the 1801 treaty bears the signature of an Ottoman admiral (the Ottoman sultan was nominal ruler of Egypt); the Egyptian government has made no formal request | PBS/AP | secondary | Video wording: "Egyptian scholars have petitioned for its return; the Museum says..." |
| Al Jazeera, CBS and artnet articles on 2022 | search only | UNOPENED | |

## 5. Before Champollion: de Sacy, Åkerblad, Young
| Claim | Source | Level | Wording / note |
|---|---|---|---|
| Silvestre de Sacy (1758-1838) published 1802 (letter to Chaptal), found some proper names in the demotic, then stopped | Devauchelle slides 13-18; WP-RS ("five names"); WP-Dec | scholar + summary | |
| Åkerblad (1763-1819), 1802: a demotic alphabet of 29 letters, about half correct | Devauchelle slides 21-23 (Åkerblad 1802); WP-Dec | scholar + summary | WP-RS: "more than half" vs WP-Dec: "about half" (small disagreement) |
| Young from 1814; matched the Ptolemy cartouche to demotic; of his 13 phonetic values, 6 correct, 3 partly correct, 4 wrong | WP-Dec | summary | Robinson's chapter is blocked, so the figures are unverified from scholar level |
| Young's 1819 *Britannica* supplement article "Egypt", **anonymous**: about 218 demotic and 200 hieroglyphic words, about 80 sign correlations | WP-Dec; WP-RS | summary | |
| Young's mistake: phonetic hieroglyphs only for non-Egyptian (foreign) names | WP-Dec | summary | |
| Champollion (1822): Young thought name signs "pouvaient exprimer des syllabes entières"; "Ce point de départ faussa en très grande partie l'analyse phonétique"; credits Young with the value of four signs | Lettre | primary | Champollion's own view of Young |
| 1814: Champollion wrote to the Royal Society; Young (its secretary) answered; Précis 1824 acknowledges Young was first to identify several sound signs (Ptolemy, Berenice) | Devauchelle slide 46 (quoting I. Regulski, Louvre-Lens catalogue 2022) | scholar | balance point for sect. 7 |
| Champollion's brother pushed the Coptic route as early as 1809: "traduis ce texte grec en copte" and compare | Devauchelle slide 26 (Champollion-Figeac letter, 26 May 1809) | scholar (quoting primary letter) | good scene: the brothers' letters |
| 1809, Champollion: "je suis convaincu que l'on ne parviendra jamais à l'expliquer entièrement" | Devauchelle slide 27 | scholar (quoting letter) | a strong early-despair line |

## 6. Champollion
| Claim | Source | Level | Wording / note |
|---|---|---|---|
| Born 23 Dec 1790, Figeac; raised largely by his older brother Jacques-Joseph (Champollion-Figeac) | WP-JFC | summary | |
| Languages: Coptic, Greek, Latin, Hebrew, Arabic and more; learned Coptic partly from the priest Youhanna Chiftichi; "I dream in Coptic" | WP-JFC; WP-Dec (studied Coptic under de Sacy and others) | summary | quote source not checked |
| Philae obelisk (found by Bankes 1815; reached London Dec 1821; Kingston Lacy, Dorset): names Ptolemy VIII and Cleopatra II/III; Bankes noted "Cleopatra" in the margin of lithographs; Champollion got a copy (via Letronne) | https://en.wikipedia.org/wiki/Philae_obelisk; WP-Dec (saw it Jan 1822); WP-JFC (unknown whether he saw Bankes's note) | summary | Bankes later claimed credit. Sources disagree on dates for erection (1829 vs 1830) |
| Lettre: compares the Ptolemy cartouche (Rosetta) with the Philae cartouche "Cleopatra"; shared signs: lion = Λ, flower/loop = Ο, parallelogram = Π, plus Σ; hawk (Α), open hand (Τ), mouth (Ρ) are new | Lettre | primary | Champollion's 1822 object names differ from modern ones (sect. 9) |
| Lettre alphabet: first "douze signes", later "quinze signes hiéroglyphiques tirés des trois cartouches"; Υ, Ζ, Ψ still unknown | Lettre | primary | NatGeo says the Lettre listed "25 confirmed phonetic signs" (secondary): **disagreement** about which counts are meant. Avoid giving a number or say "a short alphabet" |
| **The Lettre covers only Greek and Roman rulers**: no Ramesses or Thutmose; older monuments "résistant constamment" | Lettre | primary | key misconception (sect. 11) |
| Lettre dated "Paris, le 22 septembre 1822"; extract read to the Académie 27 Sept 1822 | Lettre (signature and footnote); BYU (Bennett) | primary | Young was in the audience (WP-Dec, summary) |
| Abu Simbel copies by architect **Jean-Nicolas Huyot**: the Précis names "M. Huyot, membre de l'Institut, les a copiés"; reads "RamsÈs" with Ra (sun) for the first syllable | Précis (OCR p. ~215-220) | primary | BYU (Bennett): drawings arrived 14 Sept 1822 at 22 rue Mazarine (secondary) |
| Coptic *mise* = "birth" supported the m-s value in Ramesses; Thutmose read the same way | WP-Dec; WP-JFC | summary | NatGeo: *ra-mes-su*, *mes* "gave birth to", *su* "him" (secondary) |
| "Je tiens l'affaire!" / "Je tiens mon affaire!" then fainting, 14 Sept 1822: **tradition**. Earliest version Adolphe Rochas 1856; repeated by Aimé Champollion-Figeac (**Jacques-Joseph's son, i.e. nephew**); Jacques-Joseph may be the source of both | WP-Dec (citing Hartleben, Robinson) | summary | wording varies (BYU: Parkinson vs Adkins). BYU: "five days" recovery claim. Tell it as "the family story goes..." |
| Breakthrough date itself **disputed**: Hartleben 14 Sept 1822; Robinson suggests Dec 1822; Buchwald & Josefowicz no earlier than March 1823; Hartleben tradition of 23 Dec 1821 too | WP-Dec | summary | safest: "in September 1822 he announced..." |
| Précis 1824: the system is "figuratif, symbolique et phonétique à-la-fois" | Précis OCR line ~14900 | primary | the core insight: phonetic + logograms + determinatives (modern terms: WP "Egyptian hieroglyphs") |
| Précis on sign totals: Bruce counted 514, Zoëga 958; Champollion got fewer than Zoëga | Précis OCR p. 263-264 | primary | |
| "1,419 hieroglyphic signs vs 486 Greek words" | Vikidia, TheCollector; ARCSI gives **1,519** | snippets, UNOPENED/weak | **NOT in the Précis OCR** (grep: no 1419/486). BYU: signs outnumbered Greek words "about three to one". WP-Dec: he "counted about 860 hieroglyphic signs" (Pope 1999). Treat the exact figures as unverified |
| Champollion's grammar and dictionary published after his death | WP-RS | summary | |

## 7. Young vs Champollion priority dispute
| Claim | Source | Level | Wording / note |
|---|---|---|---|
| Champollion, Précis 1824: reached his results "sans avoir aucune connaissance des opinions de M. le docteur Young"; guessing the cartouche was Ptolemy is no discovery, "une découverte véritable, ce serait d'avoir réellement lu ce nom" | Précis OCR p. 20-21 | primary | his side in his own words |
| Young: "if he did borrow an English key, the lock was so dreadfully rusty, that no common arm would have had strength enough to turn it" | https://the-past.com/feature/deciphering-the-decipherers-young-versus-champollion/ (A. Robinson, *Current World Archaeology* 122) | scholar/secondary | Young's side, also a backhanded compliment |
| Young: "I cannot resist the natural inclination, to make a public claim to whatever credit may be my due" | Devauchelle slide 46 | scholar | |
| Young 1823 *Account*: Champollion extended phonetic values, but Åkerblad pioneered the demotic | Devauchelle slide 46 (Regulski) | scholar | Champollion: he would "never consent to recognise any other original alphabet" (WP-Dec, summary) |
| Scholars still divided on Champollion's independence | WP-Dec | summary | neutral video line: "Young opened the door a crack; Champollion walked through. Who deserves how much is still argued." |

## 8. Later life
| Claim | Source | Level | Wording / note |
|---|---|---|---|
| Franco-Tuscan expedition to Egypt 1828-1829 | WP-Dec; NatGeo (late 1829 return) | summary/secondary | |
| Strokes from late 1831; died Paris 4 March 1832, aged 41 | WP-JFC; WP-Dec | summary | cause: "strokes" (WP-Dec), not checked further |
| Last Collège de France lecture 12 Dec 1831 (on hieratic) | Devauchelle slide 31 | scholar | |

## 9. Worked example: signs
| Item | Source | Level | Note |
|---|---|---|---|
| Ptolemy (Ptwlmys) modern Gardiner codes: **Q3** p (stool) - **X1** t (bread loaf) - **V4** wA (lasso) - **E23** l (lion) - **Aa15** m - **M17** i (doubled: y) - **S29** s (folded cloth) | https://en.wikipedia.org/wiki/Egyptian_hieroglyphs (alt text) | summary | the object names (stool, loaf, lasso, cloth) are standard but not quoted on an opened page. Verify against a Gardiner list before the on-screen labels |
| Cleopatra (qljwꜣpdrꜣ.t): N29 q, E23 l, M17 i, V4, Q3 p, D46 d, D21 r, G1 A, X1 t (+ H8 egg determinative) | same | summary | shared with Ptolemy: **p (Q3), l (E23), wA/o (V4), t (X1)**; Cleopatra uses the hand D46 for her "t" sound, and X1 is the feminine ending |
| Champollion's 1822 names for the same signs: Π "parallélogramme", Τ "segment de sphère", Ο "fleur", Λ "lion en repos" (not "couché": independent review), Σ "trait recourbé"; in Cleopatra Κ "quart de cercle", Α "épervier", Τ "main ouverte", Ρ "bouche" | Lettre | primary | the video can show his labels, then the modern ones |
| Ramesses: Ra (sun disc) + ms + s(s); Coptic *mise* "to give birth" | Précis (reads "RamsÈs", Ra = sun); WP-Dec | primary + summary | Gardiner codes for the Abu Simbel spelling (N5 sun, F31 ms, S29 s) **not verified** |

## Open / unverified
- British Museum pages (object EA24, blog) not opened: weight/size, painted texts, exact find date, "granodiorite" should come from the BM itself. Retry from a normal browser or with the user's permission.
- Robinson's scholar account of Young's 13 values (6/3/4), the fainting story and the breakthrough date: book chapter blocked. Only Wikipedia summary and one Robinson magazine excerpt were read.
- 1,419 vs 486: no primary source found; the Précis 1824 does not contain it. Possibly from Champollion's later *Grammaire* or a later author: do not use, or say "far more signs than Greek words".
- Which stelae are copies of the 196 BC decree (Nubayrah, Elephantine, Noub Taha): only the "28 copies, 21 in Egypt" BM figure (via AP) is usable.
- Exact discovery day (mid-July 1799 accounts vary); whether Bouchard or d'Hautpoul "found" it.
- Gardiner codes for the Ramesses spelling; sign object names.
- Kircher's correct phonetic value (WP says he identified one; which sign was not checked).

## Likely misconceptions to correct in the video
- **The Stone alone did not crack it.** The Philae obelisk (Cleopatra), papyri, Coptic and the Abu Simbel copies were needed. Devauchelle's lecture title asks exactly this ("est-elle vraiment la clé de l'énigme ?"); the 1809 letters show years of failure on the Stone alone.
- **The Lettre (Sept 1822) read only Greek and Roman royal names.** Native names and the proof that phonetic signs ran through the whole script came with the Précis (1824) (Lettre + Précis, primary).
- **Not "pure picture-writing" and not pure alphabet:** "figuratif, symbolique et phonétique à-la-fois" (Précis).
- **Not basalt:** granodiorite (WP-RS; BM page to confirm). "Granite" in press is loose wording.
- **The scripts are not three languages:** two scripts (hieroglyphic, demotic) of the Egyptian language plus Greek (WP-RS framing; the decree text itself says "sacred, native and Greek characters").
- **Young was not a nobody, nor the real decipherer:** Champollion himself (Précis per Regulski) credited Young with the first correct sound signs.
- **The fainting story is family tradition**, first in print in 1856 (WP-Dec), not an eyewitness record.
- **394 is the last dated inscription**, not proof that the last reader died that day.

## 10. Narration CHECK items (pass 2)
Pass 2, 2026-12-02 (subagent). Lettre text fetched via the fr.wikisource parse API; Précis via the archive.org OCR (grep with whitespace-normalised regex: numbers in the Précis are **spelled out in words**, which is why pass 1 missed item 2); Devauchelle slides, Polis (two ULiège papers) and the Collège de France 2022 exhibition catalogue extract read with pypdf. Blocked this pass: nms.ac.uk (403), britannica.com (403), pbs.org/empires (403), collections.sal.org.uk (404), sjsu.edu (404), tpsalomonreinach.mom.fr (404), coptic-dictionary.org (JS only, no text). **Supersedes** the sect. 6 row "1,419 vs 486 ... NOT in the Précis" and the matching "Open" bullet.

Extra sources:
- **Polis 2022** = S. Polis, "Le point de vue de Champollion sur son déchiffrement" (in *Les hiéroglyphes avant Champollion*, 2022), https://orbi.uliege.be/bitstream/2268/289670/1/Polis_2022_Champollion_Historicisation.pdf
- **Polis-cond** = S. Polis, "Deux siècles après Champollion : les conditions d'un déchiffrement", https://orbi.uliege.be/bitstream/2268/260965/1/Polis_ChampollionCondition_Final.pdf
- **CdF-cat** = Collège de France exhibition catalogue extract, *Champollion 1822 et l'Égypte ancienne retrouva la parole* (intro J.-L. Fournet; signs note O. Perdu), https://www.college-de-france.fr/sites/default/files/media/document/2022-09/Extrait-Catalogue-Champollion.pdf

| Claim | Source | Level | Wording / note |
|---|---|---|---|
| 1. Copies of the inscription were made in Egypt and sent to France, by three methods (inked-stone print "autographie", "chalcographie", squeeze "estampage"); this spread the text in European learned circles despite the British seizure | Polis 2022, pp. 200-202 (cites Regulski 2020, *Oxford Handbook of Egyptian Epigraphy*, pp. 215-228); fig. 6 = Marcel's 1799 ink copy, BnF | scholar | "Différentes copies sont donc rapidement exécutées en Égypte même et envoyées en France" ... "Cela assure la diffusion de cette source dans les cercles intellectuels européens" |
| 1b. In London (1802) the Society of Antiquaries took plaster casts and circulated prints "to those striving to translate it" | https://the-past.com/feature/travellers-from-an-antique-land-exploring-the-collections-of-the-society-of-antiquaries-of-london/ (*Current Archaeology*) | secondary | WP-RS / WikiJournal of Humanities: four casts (Oxford, Cambridge, Edinburgh, Trinity Dublin), prints to European scholars (summary). Champollion worked from a tracing of "la gravure anglaise" (letter 25 Feb 1818, Devauchelle slide 28). Devauchelle slide 3 "Estampage et moulage" (image only) |
| 2. **Champollion's own count**: the 14 broken hieroglyphic lines match about 18 full Greek lines; at 27 words a line = 486 Greek words; the hieroglyphic text uses 1,419 signs, only 166 of distinct form; so each hieroglyph did not express one idea | Précis 1824, §18, p. 266 (OCR line ~11040-11085): "quatre cent quatre-vingt-six mots ... quatorze cent dix-neuf signes ... il n'y en a que cent soixante-six de forme différente"; "chaque hiéroglyphe n'exprimait point à lui seul une idée" | primary | **486 is his estimate** (18 lines x 27 words), not a word count. Popular "1,519" (ARCSI) is wrong. Published 1824: it is Champollion's argument, not the 1802 scholars' |
| 3. 1809 letter: "J'ai été sept jours sans démarrer sur l'inscription égyptienne et je suis convaincu que l'on ne parviendra jamais à l'expliquer entièrement. Cependant on peut compter sur le déchiffrement de plusieurs mots, lignes et phrases" | Devauchelle slide 27, headed "(1809, lettre de Champollion à Figeac)" | scholar (quoting letter) | Writer Jean-François; recipient his brother Jacques-Joseph Champollion-Figeac. "It" = "l'inscription égyptienne", the Egyptian (non-Greek) text of the Rosetta Stone; the letter opens with errors in Åkerblad's (demotic) work, so not specifically the hieroglyphic part. Year only, no day. He adds that several words, lines and phrases can still be deciphered: not total despair |
| 3b. Age: born 23 Dec 1790, so 18 for all of 1809 except 23-31 Dec | WP-JFC + arithmetic | summary | "eighteen" is safe |
| 3c. Context: 26 May 1809 Jacques-Joseph proposes the Coptic method; 10 June 1809 "M. Fourier veut absolument que tu t'occupes de la partie hiéroglyphique de l'inscription de Rosette" | Devauchelle slides 26-27 | scholar | |
| 4. Greek inscription on the **base (socle)**: a petition of the priests of Isis at Philae to King Ptolemy, "à Cléopâtre sa sœur, et à Cléopâtre sa femme" | Lettre (main text and n. 5, citing Letronne 1822; copy made at Philae by Cailliaud, Oct 1816) | primary | Champollion: the obelisk "était lié, **dit-on**, à un socle portant une inscription grecque". The Greek names **one Ptolemy and two Cleopatras** (Ptolemy VIII Euergetes II; Cleopatra II his sister, Cleopatra III his wife). Shaft hieroglyphs: Ptolemy cartouche ("chéri de Phtha", pl. I no. 23) + a female cartouche (no. 24). The Greek is **not a translation** of the hieroglyphs: Champollion inferred "Cleopatra" because the petition mentions a monument |
| 4b. Bankes "found" the obelisk in 1815 | WP Philae obelisk (sect. 6) | summary | it stood at Philae and was known; Bankes acquired/claimed it in 1815 and had it removed later. "found" is loose |
| 5. Dacier = "Secrétaire perpétuel de l'Académie royale des Inscriptions et Belles-Lettres" | Lettre title page | primary | First names Bon-Joseph (1742-1833); perpetual secretary from c. 1778 (Franklin Papers bio, https://franklinpapers.org/bio?id=3137) or 1782 (WP); in office in 1822 either way |
| 5b. Lettre finished 22 Sept, read to the Académie 27 Sept, published the next month | CdF-cat (Fournet intro); Précis p. ~16: "admis à lire à l'Académie des belles-lettres (le 27 septembre 1822) mon Mémoire ... publié le mois suivant" | primary + scholar | confirmed |
| 5c. Fainting story: "Je tiens mon affaire, vois !" "selon son premier biographe" (Rochas 1856, p. 9) | CdF-cat (Fournet) | scholar | confirms sect. 6 row |
| 6. Huyot copied the Abu Simbel ("Ibsamboul") cartouches | Précis p. 215: "M. Huyot, membre de l'Institut, les a copiés avec ce soin et cette exactitude..." | primary | Jean-Nicolas Huyot (1780-1840), architect, in Egypt 1817-1821 (fr.wikipedia, summary) |
| 6b. Copies reached Champollion in Sept 1822 / he was examining them on 14 Sept 1822 | WP-Dec citing Buchwald & Josefowicz 2020, p. 385 (Hartleben's account); NatGeo; BBC History Magazine Sept 2022 (pressreader snippet, UNOPENED) | summary / secondary | **No primary or opened scholar source for the arrival date.** Polis 2022: the Ramesses/Thutmose reading "avait causé la révélation du 14 septembre 1822", no Huyot, no arrival date |
| 7. Coptic for sun = **ⲣⲏ "rē"** (Sahidic, Bohairic) | Précis p. 218: "Le globe ou disque est le nom figuratif du soleil ⲣⲏ (Ré, Ri ou Râ)"; Wiktionary ⲣⲏ citing Crum 1939 p. 287, Černý 1976 p. 134 | primary + summary | Coptic is "Rē" (said "ray"); "Ra" is the conventional modern name of the god |
| 7b. Précis reading of the simplest Ramesses cartouche: **four signs** = disc (Ré) + "un ⲙ" + two "sceptres horizontaux affrontés" = two ⲥ, giving "Rêmsès, Ramsès, Ramessè ou même Ramssè" | Précis pp. 217-218 (pl. XII no. 4) | primary | His spelling: "Ramsès" (also "Rêmsès"). He reads the 2nd sign as M alone; the modern reading is the biliteral ms (Gardiner F31), not verified on an opened page |
| 8. Coptic ⲙⲓⲥⲉ "mise" = to give birth (verb; Sahidic, Akhmimic, Lycopolitan; Bohairic ⲙⲓⲥⲓ), from Egyptian msj | Wiktionary ⲙⲓⲥⲉ (summary); Précis p. 110 "ⲙⲓⲥ ... enfanté, engendré, natus" and p. 140 group "ⲙⲥ (mes), engendré, enfant" | primary + summary | Champollion linked the m-s group to Coptic "engendré" |
| 8b. Ramesses = Rꜥ-ms-sw, "Ra is the one who bore him" | WP Ramesses II citing Clayton 1994, p. 146 | summary | standard gloss; also NatGeo (secondary) |
| 9. Three sign roles: phonograms, logograms, and determinatives which, "ajoutés à la fin d'un mot, ils signalent le champ lexical dont il relève ... en étant dépourvus de toute valeur phonétique" | CdF-cat (O. Perdu, "Les hiéroglyphes et le système hiéroglyphique") | scholar | Polis 2022 p. 216: "déterminatifs (aussi connus sous le nom de classificateurs)" |
| 9b. Champollion already described "signes purement déterminatifs" / "signes de l'espèce" (god, man, woman, star, region, house) at the end of names | Précis §110, pp. 348-349 | primary | |
| 9c. Young credited with four signs: "Π, une des formes du Τ, une des formes du Μ, et celle de l'Ι" | Lettre, note on the Berenice sign | primary | confirmed |
