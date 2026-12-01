"""Single source of the narration: writes metin.json and the scene table inside SENARYO.md."""
import json
from pathlib import Path

HERE = Path(__file__).parent
SECTIONS = []


def sec(title, link, text):
    rows = []
    for line in text.strip().splitlines():
        sid, said, screen, source = [p.strip() for p in line.split(" | ")]
        row = {"id": sid, "metin": said, "ekran": screen, "kaynak": source}
        if said.startswith("["):
            tag, row["metin"] = said.split("] ", 1)
            row["duygu"] = tag + "]"
        rows.append(row)
    SECTIONS.append((title, link, rows))


sec("Whose money?", "hook", """
h1 | Maya walks into a bank and borrows thirty dollars. | Bank A page; token MAYA arrives; MODEL label | model
h2 | A moment later, her account shows thirty dollars more. | Maya's account card: $0 -> $30 | model
h3 | [mysterious] Now check every other account. Not one of them has gone down. | All other account cards, each ticked 'unchanged' | model
h4 | [curious] So where did Maya's thirty come from? | '$30 from where?' | -
h5 | By the end, you'll be able to answer on a single page with two columns, and say what stops a bank from doing this forever. | Empty two-column page, then three empty brake slots | promise (a8, k1-k9)
""")
sec("The usual picture", "but: the picture many of us have", """
b1 | Many of us picture it like this: savers bring money in, and the bank passes it on to borrowers. | Savers -> bank -> borrower, labelled 'usual picture' | S1
b2 | In 2014, a Bank of England article, by three of its own staff, called it a misconception that banks simply do that. | Article card: McLeay, Radia, Thomas; Bank of England Quarterly Bulletin 2014 Q1 | S1 C2
b3 | To see why, let's build a tiny town. | Table clears; two empty bank pages | model
""")
sec("One page, two columns", "so: build the smallest model", """
m1 | This is Bank A. On the left is what it owns. On the right is what it owes. | Page headed BANK A: OWNS / OWES | model
m2 | Your deposit sits on the right, because it's a promise: the bank owes you that money. | A deposit slip slides into OWES | S1 C3
m3 | Bank A owns fifty dollars of reserves. That's the bank's money at the central bank, used to pay other banks. | 5 gold coins ($10 each) in OWNS: RESERVES $50 | model; S1 C8
m3b | We'll draw reserves as gold coins, though real ones are just an electronic record. | Coins labelled 'drawing: reserves are electronic' | S2 C19
m4 | It owes its customers forty dollars in deposits. | 4 deposit slips in OWES: $40 | model
m5 | The other ten is the owners' stake, called capital. | Capital block $10; both column totals $50 | model
m6 | Bank B, next door, starts exactly the same way. | Bank B page appears, identical | model
m7 | So the people in our town have eighty dollars in the bank, and in this model, nobody uses cash. | Counter MONEY IN TOWN $80; 'no cash' tag | model
m8 | Now remember the gold coins: one hundred dollars of reserves in total. | Counter RESERVES $100, pinned | model
""")
sec("The loan", "but: where does a loan go?", """
l1 | [curious] Maya asks Bank A for thirty dollars. Where would you put that on the page? | Maya token; floating '$30 loan ?' | model
l2 | The loan goes on the left. Maya now owes the bank, so it's something the bank owns. | Coral loan slip $30 into OWNS | model
l3 | And on the right, the bank writes thirty dollars into Maya's account. | Teal deposit slip MAYA $30 into OWES | model; S1 C1
l4 | [surprised] No coins moved, and no other account went down. | Coins and other slips outlined, 'unchanged' | model
l5 | Both sides grew by thirty, so the page still balances. | Totals $80 = $80 | model
l6 | The town now has one hundred and ten dollars in the bank. A moment ago it had eighty. | MONEY IN TOWN $80 -> $110; reserves greyed: 'not counted' | model
l6b | Reserves don't count here, because the townspeople can't spend them. | Reserve coins outlined: 'not money the town can spend' | S1 C8; S5 C20
l7 | Real banks typically do the same: instead of handing over banknotes, they credit your account. | Banknotes crossed out, account credit highlighted | S1 C5
l8 | The Bank of England article says that whenever a bank makes a loan, it simultaneously creates a matching deposit. | Quote card with the exact sentence | S1 C1
l9 | [warmly] New money, born together with a new debt. | Loan slip and deposit slip linked | model; S1 C1
""")
sec("The money leaves", "but: Maya wants to spend it", """
p1 | [playfully] So can a bank just keep doing that? Well, Maya borrowed because she wants to spend. | Ghost loan slips stacking, then Maya token moves | model; S1 C12
p2 | She buys a bike from Leo, who banks at Bank B. | Bike icon; Maya -> Leo | model
p3 | Her thirty leaves her account and appears in Leo's. | Deposit slip travels from A to B, renamed LEO | model; S1 C7
p4 | In our model, each payment between banks is settled in reserves, so thirty dollars in coins move too. | 3 coins travel A -> B | model; S1 C7
p5 | Bank A is down to twenty in reserves. Bank B has eighty. | RESERVES A $20, B $80; total still $100 | model
p6 | The town still has one hundred and ten. The money changed hands, but it didn't disappear. | MONEY IN TOWN $110 | model
p7 | [serious] Now look at Bank A. If it lent another thirty and that left too, twenty in coins couldn't cover it. | Ghost payment of 3 coins against 2; one missing | model; S1 C7
p8 | So a bank can't just lend on and on. It has to keep or attract deposits, or borrow, and that costs money. | Arrows back into A: 'deposits', 'borrowing', 'cost' | S1 C7
p9 | That's why savers still matter, and why banks usually pay interest to hold on to funding. | Saver token with '%' | S1 C7
p10 | But for banks as a whole, saving more doesn't, by itself, add deposits. What you don't spend stays in your account instead of moving to a shop's. | One slip stays with saver instead of going to shop; counter unchanged | S1 C6
""")
sec("Count the coins", "so: let both banks lend", """
a1 | [curious] Now Bank B lends thirty dollars too, to Noor. | Loan slip into B OWNS, deposit NOOR into B OWES | model
a2 | Noor pays Sam, who banks at Bank A, and thirty dollars of reserves travel back. | Deposit slip B -> A as SAM; 3 coins B -> A | model
a3 | Count the gold coins: fifty at A, and fifty at B. | 5 + 5 coins counted | model
a4 | [amazed] One hundred, exactly where we started. | RESERVES $100 pinned counter glows | model
a5 | Yet the money in town went from eighty to one hundred and forty. | MONEY IN TOWN $80 -> $140 | model
a6 | That's sixty dollars more, and the two loans add up to sixty. | Two loan slips pulled out: 30 + 30 = 60 | model
a7 | When other banks are lending too, money that leaves one bank can be matched by money coming in. | Two opposite arrows cancel | S1 C9
a8 | [warmly] So Maya's thirty didn't come out of anyone's account. The bank wrote it when it made the loan. | Replay: loan left, deposit right; 'answer' | model; S1 C1
a9 | And this is no side detail. At the end of 2013, about ninety-seven percent of the money held by households and companies in the UK was bank deposits. | 100-dot square: 97 deposits, 3 cash; 'UK, Dec 2013' | S1 C4
a10 | The article adds that those deposits are mostly created by commercial banks themselves. | 'mostly created by banks' | S1 C4
""")
sec("Paying it back", "but: what happens at repayment?", """
r1 | [mysterious] If a loan creates money, what happens when you pay it back? | '?' over Maya's loan | -
r2 | Say Sam pays Maya thirty dollars to paint his fence. They both bank at A, so no coins need to move. | Fence icon; slip SAM -> MAYA inside A | model
r3 | Then Maya repays her loan. | Maya's slip and loan slip move together | model
r4 | Her deposit goes down by thirty, and the loan disappears with it. | Both slips vanish; totals $50 = $50 | model; S1 C10
r5 | [softly] The town drops from one hundred and forty to one hundred and ten. | MONEY IN TOWN $140 -> $110 | model
r6 | Making loans creates deposits, and repaying them destroys deposits. Real loans also charge interest, which we've left out. | 'loan: +money / repay: -money'; 'no interest in model' | S1 C10
""")
sec("The other story", "but: many learned something else", """
x1 | Maybe you learned a different story: the central bank sets the amount of reserves, and banks multiply them into loans and deposits. | Textbook card: reserves x multiplier -> deposits | S1 C14
x2 | A Bank of England article says that can be a useful textbook introduction, but it isn't an accurate description of how money is created. | 'useful textbook introduction / not an accurate description' | S1 C14
x2b | In normal times, it says, the central bank sets an interest rate, and supplies the reserves that banks demand. | 'central bank: sets the rate, supplies reserves on demand (normal times)' | S1 C21
x3 | A 2010 study by Seth Carpenter, then at the US Federal Reserve, and Selva Demiralp of Koç University found that textbook link implausible in the United States, using data since 1990. | Paper card: Carpenter & Demiralp, 2010, 'US data since 1990'; 'staff working paper: authors' views, not the Fed's' | S3 C15
x4 | And since March 2020, US banks have had no reserve requirement at all. | 'US required reserve ratio: 0% since 26 Mar 2020' ; 'US only' | S4 C16
""")
sec("Three brakes", "but: not without limit", """
k1 | [curious] So can banks create as much money as they like? No. There are brakes. | Three brake slots: BANK, PEOPLE, CENTRAL BANK | S1 C12
k2 | First, the bank itself. Suppose Noor never pays back a cent. | BRAKE 1; Noor's loan flickers; 'what if' tag | model
k3 | Her loan is wiped off the left side of Bank B, but what the bank owes its depositors, on the right, doesn't shrink. | Loan slip removed; deposits unchanged | model
k4 | Bank B now owns fifty and owes its depositors seventy. | OWNS $50 vs deposits $70 | model
k5 | [serious] The owners' ten absorbs part of the loss. Twenty is still missing, so in this model, Bank B is bust. | Capital written down to $0 in place; 'missing $20' | model; S1 C13
k6 | That's a reason for banks to weigh risk and profit, and for regulators to require them to hold capital. | 'risk · profit · capital rules' | S1 C12, C13
k6b | And if banks all lend more because they underrate the risk, the whole system can become fragile. | Both pages wobble: 'underrated risk -> fragile system' | S1 C22
k7 | Second, people. Someone has to want the loan, and new money can vanish quickly if it's used to pay off old bank loans. | BRAKE 2; a deposit meets an old bank loan, both vanish | S1 C12
k8 | Third, the central bank. In normal times it sets the interest rate on reserves, which feeds into the rates banks charge and pay. | BRAKE 3; dial 'rate on reserves' -> loan and savings rates | S1 C12
k9 | That price of credit shapes how much gets borrowed, and the Bank of England calls monetary policy the ultimate limit. | Dial up; fewer NEW loan slips arrive | S1 C12
""")
sec("Limits, and your turn", "so: the answer, with its edges", """
y1 | Our town is tiny: two banks, no cash, no interest, and a fixed pile of reserves. | Both pages: 'model, not real life'; 'no cash, interest, collateral; reserves held fixed' | model
y2 | Loans aren't the only source either. When banks buy assets from non-banks, new deposits appear. Large central bank purchases from non-banks, called quantitative easing, can do this too. | Bond card swaps for deposit slip | S1 C11
y3 | And there's more than one way to model this. A 2017 paper by Faure and Gersbach finds that in a model with no uncertainty, and therefore no bank default, the lender-in-the-middle approach and the money-creation approach lead to the same allocation of resources. | Paper card: 'in a model with no uncertainty, so no default: both approaches, same allocations' | S6 C18
y4 | [warmly] So whose account went down when Maya borrowed? Nobody's. | Opening image returns, all accounts ticked | model
y5 | The bank wrote a loan on one side and a deposit on the other. | The page: loan left, deposit right | model; S1 C1
y6 | [curious] Before today, where did you think a loan's money came from? Tell me in the comments. | Empty comment card | -
y7 | [playfully] Next time: why does your phone need Einstein? | Bridge card: satellite and phone | channel plan #3
""")

rows = [r for _, _, rs in SECTIONS for r in rs]
assert len({r["id"] for r in rows}) == len(rows)
(HERE / "metin.json").write_text('{"ses": "en-US-AndrewNeural", "hiz": "+0%", "cumleler": [\n'
    + ",\n".join(" " + json.dumps(r, ensure_ascii=False) for r in rows) + "\n]}\n", encoding="utf-8")
table = []
for title, link, rs in SECTIONS:
    table.append(f"\n### {title} ({link})\n| id | Narration | On screen | Source |\n|---|---|---|---|")
    table += [f"| {r['id']} | {(r.get('duygu', '') + ' ' + r['metin']).strip()} | {r['ekran']} | {r['kaynak']} |" for r in rs]
doc = HERE / "SENARYO.md"
head = doc.read_text(encoding="utf-8").split("## Scene table")[0]
doc.write_text(head + "## Scene table\n" + "\n".join(table) + "\n", encoding="utf-8")
words = sum(len(r["metin"].split()) for r in rows)
print(len(rows), "sentences,", words, "words,", sum(len(r["metin"]) for r in rows), "chars,",
      sum("duygu" in r for r in rows), "tags; est.", round(words / (1230 / 496)), "s")
