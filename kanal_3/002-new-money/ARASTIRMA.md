# Video 2 research: where new money comes from (accessed 2026-11-30)

Level: **primary** (institution / original paper) · **author** (researchers' own paper) · **abstract** (only the abstract read) · **model** (our construction, checked by arithmetic).

## Sources
| K | Source | Level | Read |
|---|---|---|---|
| S1 | McLeay, Radia, Thomas, "Money creation in the modern economy", Bank of England Quarterly Bulletin 2014 Q1. [pdf](https://www.bankofengland.co.uk/-/media/boe/files/quarterly-bulletin/2014/money-creation-in-the-modern-economy.pdf) | primary | main text pp.14-23, QE passages |
| S2 | McLeay, Radia, Thomas, "Money in the modern economy: an introduction", same Bulletin. [pdf](https://www.bankofengland.co.uk/-/media/boe/files/quarterly-bulletin/2014/money-in-the-modern-economy-an-introduction.pdf) | primary | the reserves paragraph |
| S3 | Carpenter, Demiralp, "Money, Reserves, and the Transmission of Monetary Policy: Does the Money Multiplier Exist?", FEDS 2010-41. [pdf](https://www.federalreserve.gov/pubs/feds/2010/201041/201041pap.pdf) (preliminary staff paper, not the Board's view) | author | title page, abstract, introduction, conclusion |
| S4 | Federal Reserve Board, [Reserve Requirements](https://www.federalreserve.gov/monetarypolicy/reservereq.htm) | primary | the 0% statement. **Recheck on publish day** |
| S5 | Deutsche Bundesbank Monthly Report, April 2017, money creation article. [pdf](https://www.bundesbank.de/resource/blob/654284/df66c4444d065a7f519e2ab0c476df58/mL/2017-04-money-creation-process-data.pdf) | primary | summary and introduction (independent support for C1, C12) |
| S6 | Faure, Gersbach, "Loanable funds vs money creation in banking: a benchmark result", CFS WP 587, 2017. [record](https://econpapers.repec.org/RePEc:zbw:cfswop:587) | abstract | abstract only (via fetch agent; PDF blocked) |

## Claims
| C | Claim | Source |
|---|---|---|
| C1 | Principal way deposits are created: commercial bank lending. "Whenever a bank makes a loan, it simultaneously creates a matching deposit in the borrower's bank account, thereby creating new money." | S1 p.14; S5 |
| C2 | Misconception: banks act **simply** as intermediaries lending out savers' deposits | S1 p.15 |
| C3 | A deposit is the bank's IOU / liability to the customer | S1 pp.15-16 |
| C4 | Bank deposits were 97% of UK broad money (money held by households and companies), December 2013; mostly created by commercial banks; the rest of broad money is currency (screen: "3% cash: notes and coins"; text re-read 2026-11-30) | S1 p.15 |
| C5 | A lender typically credits the account instead of handing over banknotes | S1 p.16 |
| C6 | Saving does not by itself increase deposits or funds available to lend (aggregate: the deposit would otherwise have gone to a company as payment) | S1 p.15 |
| C7 | Payments between banks are settled in reserves; a bank financing all lending this way would run short; it must attract or retain deposits or other liabilities; interest cost matters | S1 pp.18-19 |
| C8 | Reserves are the central bank's IOU to commercial banks, used for payments; the public cannot hold them | S1 pp.16, 24 |
| C9 | When other banks also lend, a bank is likely to gain deposits from their lending | S1 p.19 |
| C10 | Repaying bank loans destroys money | S1 p.16 |
| C11 | Banks buying assets from non-banks creates deposits; so does QE | S1 pp.17, 24 |
| C12 | Limits: profitability and competition, risk, prudential regulation (capital, liquidity); borrowers' demand and repayment of other debt; monetary policy (rate on reserves) as ultimate limit | S1 pp.14, 17-21; S5 |
| C13 | Banks guard against credit losses by having capital that absorbs them | S1 p.19 |
| C14 | Money multiplier: central bank sets reserves, multiplied into loans and deposits; "can be a useful way of introducing money and banking" but "not an accurate description of how money is created in reality" | S1 pp.15-16 |
| C15 | With US data from recent decades the simple textbook link is implausible; reserve changes unrelated to lending changes | S3 conclusion |
| C16 | US reserve requirement ratios 0% effective 26 March 2020 | S4 |
| C18 | The loanable-funds and money-creation approaches give the same allocations when there is no uncertainty and thus no bank default | S6 abstract |
| C19 | Reserves are an electronic record of what the central bank owes each bank | S2 |
| C20 | Banks' reserves are not part of the money supply | S5 p.15 |
| C21 | In normal times the central bank sets the rate on reserves and supplies reserves on demand; their total does not directly constrain lending | S1 pp.16, 21 |
| C22 | If banks lend more on an unwarranted perception of low risk, the system can become more fragile | S1 p.20 |

## Checks (2026-11-30)
- Own sentence-source comparison; model order check (default scenario follows the repayment: town $110).
- Independent checker (did not see my results): model numbers correct; 2 must-fix, 10 should-fix, several minor. Must-fix and should-fix applied after checking the source text (S2 sentence read here). Left as is: euro-area reserve requirements are only noted on screen as "US only"; a7 wording kept, risk covered by k6b. New and changed sentences were re-compared by me, not by the checker.
- Second independent check (2026-11-30, all sentences and screen texts, S1-S5 opened, S6 abstract): no must-fix; model arithmetic confirmed; S4 still showed 0%. Main findings re-checked by me against the extracted source text (S1 quotes, S3 sample since 1990, S6 abstract).
  - Screen-only fixes applied, changed stills viewed: full x2 quote, x1 label size, k5 capital written down in place, k3 note, p8/p9 tags, k9 effect size and attribution, a10 date, a2 in-flight row, x3/y2/y3 wording.
  - Narration changes (k3, x3, y2, y3): waiting for the user's OK (`../DEVAM.md`).
  - Seen only as a search result, not read: Selgin, "Banks Are Intermediaries of Loanable Funds" (Cato WP 80, 2024); nothing relies on it.
- Not verified: S6 beyond its abstract; S4 must be rechecked on publish day.

## Other views and limits
- Textbook intermediary / multiplier view: reported in the video, with S1 and S3 against it.
- S6: the difference may not matter in a benchmark model. Differences under risk are **not** claimed in the video (not read).
- Tobin (1963), cited by S1 for limits on creation: the scan was not read, so he is not named.
- Left out of the model: cash, interest, collateral recovery, deposit insurance, central bank lending, foreign payments.
- No investment advice, no position on banking reform.
